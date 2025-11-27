const hre = require("hardhat");
const fs = require('fs');
const path = require('path');

async function main() {

    const wnative = "0xE30feDd158A2e3b13e9badaeABaFc5516e95e8C7"
    const factoryV2 = "0xDE89D242bA372B238a266fc4b1e1f4a1A83Bb544"
    const poolDeployer = "0xC75fbF81cc29d71589bE9D3c70E6a4eDC41Ac6BC"
    const factoryV3 = "0xDeDB80903df19f9dB9b393eb66E07511CB9ABdA2"
    const posManager = "0x31CF3EA5477EaCE016c6645Ca23B18e3C390B2b0"

    const SwapRouter02Factory = await hre.ethers.getContractFactory("SwapRouter02");
    const SwapRouter02 = await SwapRouter02Factory.deploy(factoryV2, poolDeployer, factoryV3, posManager, wnative);
    await SwapRouter02.deployed()

    console.log("SwapRouter02", SwapRouter02.address)

    const MixedRouteQuoterV1Factory = await hre.ethers.getContractFactory("MixedRouteQuoterV1");
    const MixedRouteQuoterV1 = await MixedRouteQuoterV1Factory.deploy(factoryV3, poolDeployer, factoryV2, wnative);

    await MixedRouteQuoterV1.deployed()

    console.log("MixedRouteQuoterV1 to:", MixedRouteQuoterV1.address);

}

// We recommend this pattern to be able to use async/await everywhere
// and properly handle errors.
main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
