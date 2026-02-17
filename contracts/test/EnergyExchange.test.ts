import { expect } from "chai";
import { ethers } from "hardhat";
import { EnergyMarket, DERRegistry, CarbonCredits } from "../typechain-types";
import { SignerWithAddress } from "@nomiclabs/hardhat-ethers/signers";

describe("Energy Exchange Platform - Comprehensive Tests", function () {
    let energyMarket: EnergyMarket;
    let derRegistry: DERRegistry;
    let carbonCredits: CarbonCredits;
    let owner: SignerWithAddress;
    let prosumer1: SignerWithAddress;
    let prosumer2: SignerWithAddress;
    let consumer: SignerWithAddress;
    let producer: SignerWithAddress;

    beforeEach(async function () {
        [owner, prosumer1, prosumer2, consumer, producer] = await ethers.getSigners();

        // Deploy contracts
        const EnergyMarket = await ethers.getContractFactory("EnergyMarket");
        energyMarket = await EnergyMarket.deploy();
        await energyMarket.deployed();

        const DERRegistry = await ethers.getContractFactory("DERRegistry");
        derRegistry = await DERRegistry.deploy();
        await derRegistry.deployed();

        const CarbonCredits = await ethers.getContractFactory("CarbonCredits");
        carbonCredits = await CarbonCredits.deploy();
        await carbonCredits.deployed();
    });

    describe("EnergyMarket Contract", function () {
        describe("Order Placement", function () {
            it("Should allow users to place sell orders", async function () {
                const energyAmount = ethers.utils.parseEther("100"); // 100 kWh
                const pricePerKwh = ethers.utils.parseEther("0.15"); // $0.15 per kWh

                await expect(
                    energyMarket.connect(prosumer1).placeSellOrder(
                        energyAmount,
                        pricePerKwh,
                        "solar"
                    )
                ).to.emit(energyMarket, "OrderPlaced");
            });

            it("Should allow users to place buy orders", async function () {
                const energyAmount = ethers.utils.parseEther("50");
                const pricePerKwh = ethers.utils.parseEther("0.16");

                await expect(
                    energyMarket.connect(consumer).placeBuyOrder(
                        energyAmount,
                        pricePerKwh,
                        { value: ethers.utils.parseEther("8") } // 50 * 0.16
                    )
                ).to.emit(energyMarket, "OrderPlaced");
            });

            it("Should reject orders with zero energy amount", async function () {
                await expect(
                    energyMarket.connect(prosumer1).placeSellOrder(
                        0,
                        ethers.utils.parseEther("0.15"),
                        "solar"
                    )
                ).to.be.revertedWith("Invalid energy amount");
            });

            it("Should reject orders with zero price", async function () {
                await expect(
                    energyMarket.connect(prosumer1).placeSellOrder(
                        ethers.utils.parseEther("100"),
                        0,
                        "solar"
                    )
                ).to.be.revertedWith("Invalid price");
            });
        });

        describe("Order Matching", function () {
            it("Should automatically match compatible orders", async function () {
                // Prosumer places sell order
                await energyMarket.connect(prosumer1).placeSellOrder(
                    ethers.utils.parseEther("100"),
                    ethers.utils.parseEther("0.15"),
                    "solar"
                );

                // Consumer places matching buy order
                await expect(
                    energyMarket.connect(consumer).placeBuyOrder(
                        ethers.utils.parseEther("50"),
                        ethers.utils.parseEther("0.15"),
                        { value: ethers.utils.parseEther("7.5") }
                    )
                ).to.emit(energyMarket, "TradeExecuted");
            });

            it("Should partially fill orders", async function () {
                await energyMarket.connect(prosumer1).placeSellOrder(
                    ethers.utils.parseEther("100"),
                    ethers.utils.parseEther("0.15"),
                    "solar"
                );

                await energyMarket.connect(consumer).placeBuyOrder(
                    ethers.utils.parseEther("30"),
                    ethers.utils.parseEther("0.15"),
                    { value: ethers.utils.parseEther("4.5") }
                );

                // Check remaining order amount
                const orders = await energyMarket.getSellOrders(10);
                expect(orders[0].energyAmount).to.equal(ethers.utils.parseEther("70"));
            });
        });

        describe("Order Cancellation", function () {
            it("Should allow users to cancel their own orders", async function () {
                await energyMarket.connect(prosumer1).placeSellOrder(
                    ethers.utils.parseEther("100"),
                    ethers.utils.parseEther("0.15"),
                    "solar"
                );

                await expect(
                    energyMarket.connect(prosumer1).cancelOrder(1)
                ).to.emit(energyMarket, "OrderCancelled");
            });

            it("Should not allow users to cancel others' orders", async function () {
                await energyMarket.connect(prosumer1).placeSellOrder(
                    ethers.utils.parseEther("100"),
                    ethers.utils.parseEther("0.15"),
                    "solar"
                );

                await expect(
                    energyMarket.connect(prosumer2).cancelOrder(1)
                ).to.be.revertedWith("Not order owner");
            });
        });

        describe("Fee Distribution", function () {
            it("Should collect platform fees on trades", async function () {
                await energyMarket.connect(prosumer1).placeSellOrder(
                    ethers.utils.parseEther("100"),
                    ethers.utils.parseEther("0.15"),
                    "solar"
                );

                const initialBalance = await ethers.provider.getBalance(energyMarket.address);

                await energyMarket.connect(consumer).placeBuyOrder(
                    ethers.utils.parseEther("100"),
                    ethers.utils.parseEther("0.15"),
                    { value: ethers.utils.parseEther("15") }
                );

                const finalBalance = await ethers.provider.getBalance(energyMarket.address);
                expect(finalBalance).to.be.gt(initialBalance);
            });
        });
    });

    describe("DERRegistry Contract", function () {
        describe("DER Registration", function () {
            it("Should allow users to register DERs", async function () {
                await expect(
                    derRegistry.connect(prosumer1).registerDER(
                        0, // Solar
                        ethers.utils.parseEther("10"), // 10 kW capacity
                        "Rooftop Solar Array",
                        "123 Main St"
                    )
                ).to.emit(derRegistry, "DERRegistered");
            });

            it("Should reject DERs with zero capacity", async function () {
                await expect(
                    derRegistry.connect(prosumer1).registerDER(
                        0,
                        0,
                        "Invalid DER",
                        "Location"
                    )
                ).to.be.revertedWith("Invalid capacity");
            });

            it("Should assign unique IDs to each DER", async function () {
                await derRegistry.connect(prosumer1).registerDER(
                    0,
                    ethers.utils.parseEther("10"),
                    "DER 1",
                    "Location 1"
                );

                await derRegistry.connect(prosumer1).registerDER(
                    1,
                    ethers.utils.parseEther("5"),
                    "DER 2",
                    "Location 2"
                );

                const der1 = await derRegistry.getDER(1);
                const der2 = await derRegistry.getDER(2);

                expect(der1.derId).to.equal(1);
                expect(der2.derId).to.equal(2);
            });
        });

        describe("DER Verification", function () {
            it("Should allow owner to verify DERs", async function () {
                await derRegistry.connect(prosumer1).registerDER(
                    0,
                    ethers.utils.parseEther("10"),
                    "Solar Panel",
                    "Location"
                );

                await expect(
                    derRegistry.connect(owner).verifyDER(1)
                ).to.emit(derRegistry, "DERVerified");
            });

            it("Should not allow non-owners to verify DERs", async function () {
                await derRegistry.connect(prosumer1).registerDER(
                    0,
                    ethers.utils.parseEther("10"),
                    "Solar Panel",
                    "Location"
                );

                await expect(
                    derRegistry.connect(prosumer2).verifyDER(1)
                ).to.be.reverted;
            });
        });

        describe("Performance Tracking", function () {
            it("Should update DER performance metrics", async function () {
                await derRegistry.connect(prosumer1).registerDER(
                    0,
                    ethers.utils.parseEther("10"),
                    "Solar Panel",
                    "Location"
                );

                await derRegistry.connect(owner).updatePerformance(
                    1,
                    ethers.utils.parseEther("8"), // 8 kW current output
                    95 // 95% efficiency
                );

                const der = await derRegistry.getDER(1);
                expect(der.currentOutput).to.equal(ethers.utils.parseEther("8"));
                expect(der.efficiency).to.equal(95);
            });
        });
    });

    describe("CarbonCredits Contract", function () {
        describe("Credit Minting", function () {
            it("Should allow owner to mint carbon credits", async function () {
                await carbonCredits.connect(owner).mint(
                    prosumer1.address,
                    ethers.utils.parseEther("100")
                );

                const balance = await carbonCredits.balanceOf(prosumer1.address);
                expect(balance).to.equal(ethers.utils.parseEther("100"));
            });

            it("Should not allow non-owners to mint credits", async function () {
                await expect(
                    carbonCredits.connect(prosumer1).mint(
                        prosumer2.address,
                        ethers.utils.parseEther("100")
                    )
                ).to.be.reverted;
            });
        });

        describe("Emissions Tracking", function () {
            it("Should record emissions for users", async function () {
                await carbonCredits.connect(owner).recordEmissions(
                    consumer.address,
                    ethers.utils.parseEther("50")
                );

                const emissions = await carbonCredits.getEmissions(consumer.address);
                expect(emissions).to.equal(ethers.utils.parseEther("50"));
            });

            it("Should accumulate emissions over time", async function () {
                await carbonCredits.connect(owner).recordEmissions(
                    consumer.address,
                    ethers.utils.parseEther("30")
                );

                await carbonCredits.connect(owner).recordEmissions(
                    consumer.address,
                    ethers.utils.parseEther("20")
                );

                const emissions = await carbonCredits.getEmissions(consumer.address);
                expect(emissions).to.equal(ethers.utils.parseEther("50"));
            });
        });

        describe("Offset Functionality", function () {
            it("Should allow users to offset emissions with credits", async function () {
                // Mint credits
                await carbonCredits.connect(owner).mint(
                    consumer.address,
                    ethers.utils.parseEther("100")
                );

                // Record emissions
                await carbonCredits.connect(owner).recordEmissions(
                    consumer.address,
                    ethers.utils.parseEther("50")
                );

                // Offset emissions
                await carbonCredits.connect(consumer).offsetEmissions(
                    ethers.utils.parseEther("50")
                );

                const emissions = await carbonCredits.getEmissions(consumer.address);
                const balance = await carbonCredits.balanceOf(consumer.address);

                expect(emissions).to.equal(0);
                expect(balance).to.equal(ethers.utils.parseEther("50"));
            });

            it("Should reject offset attempts without sufficient credits", async function () {
                await carbonCredits.connect(owner).recordEmissions(
                    consumer.address,
                    ethers.utils.parseEther("100")
                );

                await expect(
                    carbonCredits.connect(consumer).offsetEmissions(
                        ethers.utils.parseEther("100")
                    )
                ).to.be.revertedWith("Insufficient credits");
            });
        });
    });

    describe("Integration Tests", function () {
        it("Should handle complete prosumer workflow", async function () {
            // 1. Register DER
            await derRegistry.connect(prosumer1).registerDER(
                0,
                ethers.utils.parseEther("10"),
                "Solar Panel",
                "Location"
            );

            // 2. Verify DER
            await derRegistry.connect(owner).verifyDER(1);

            // 3. Place sell order
            await energyMarket.connect(prosumer1).placeSellOrder(
                ethers.utils.parseEther("50"),
                ethers.utils.parseEther("0.15"),
                "solar"
            );

            // 4. Consumer buys energy
            await energyMarket.connect(consumer).placeBuyOrder(
                ethers.utils.parseEther("50"),
                ethers.utils.parseEther("0.15"),
                { value: ethers.utils.parseEther("7.5") }
            );

            // 5. Mint carbon credits for prosumer
            await carbonCredits.connect(owner).mint(
                prosumer1.address,
                ethers.utils.parseEther("25")
            );

            // Verify final state
            const der = await derRegistry.getDER(1);
            const credits = await carbonCredits.balanceOf(prosumer1.address);

            expect(der.isVerified).to.be.true;
            expect(credits).to.equal(ethers.utils.parseEther("25"));
        });
    });
});
