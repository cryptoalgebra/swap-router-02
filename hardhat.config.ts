import '@nomiclabs/hardhat-ethers'
import '@nomicfoundation/hardhat-verify'
import '@nomiclabs/hardhat-waffle'
import 'hardhat-typechain'
import 'hardhat-watcher'

const path = require('path');
const config = require('dotenv').config({ path: path.resolve(__dirname, '.env') });
const { PK, API_KEY } =
  config.parsed || {};

const DEFAULT_COMPILER_SETTINGS = {
  version: '0.8.20',
  settings: {
    evmVersion: 'istanbul',
    optimizer: {
      enabled: true,
      runs: 10_000,
    },
    metadata: {
      bytecodeHash: 'none',
    },
  },
}

export default {
  networks: {
    hardhat: {
      allowUnlimitedContractSize: false,
    },
    mainnet: {
      url: `https://mainnet.infura.io/v3/${process.env.INFURA_API_KEY}`,
    },
    ropsten: {
      url: `https://ropsten.infura.io/v3/${process.env.INFURA_API_KEY}`,
    },
    rinkeby: {
      url: `https://rinkeby.infura.io/v3/${process.env.INFURA_API_KEY}`,
    },
    goerli: {
      url: `https://goerli.infura.io/v3/${process.env.INFURA_API_KEY}`,
    },
    kovan: {
      url: `https://kovan.infura.io/v3/${process.env.INFURA_API_KEY}`,
    },
    arbitrumRinkeby: {
      url: `https://rinkeby.arbitrum.io/rpc`,
    },
    okx: {
      url: `https://xlayertestrpc.okx.com`,
      chainId: 195,
      accounts: [PK],
    },
    optimismKovan: {
      url: `https://kovan.optimism.io`,
    },
    sonicTestnet: {
      url: `https://rpc.testnet.soniclabs.com/`,
      chainId: 64165,
      accounts: [PK],
    },
    sonicMainnet: {
      url: `https://rpc.soniclabs.com`,
      chainId: 146,
      accounts: [PK]
    },
    optimism: {
      url: `https://mainnet.optimism.io`,
    },
  },
  etherscan: {
    // Your API key for Etherscan
    // Obtain one at https://etherscan.io/
    apiKey: API_KEY,
    customChains: [
      {
        network: 'okx',
        chainId: 195,
        urls: {
          apiURL: 'https://www.oklink.com/api/v5/explorer/contract/verify-source-code-plugin/XLAYER_TESTNET',
          browserURL: 'https://www.oklink.com/xlayer-test',
        },
      },
      {
        network: 'sonicTestnet',
        chainId: 64165,
        urls: {
          apiURL: 'https://api.routescan.io/v2/network/testnet/evm/64165/etherscan',
          browserURL: 'https://routescan.io',
        },
      },
      {
        network: 'sonicMainnet',
        chainId: 146,
        urls: {
          apiURL: 'https://api.sonicscan.org/api',
          browserURL: 'https://sonicscan.org/',
        },
      },
    ]
  },
  solidity: {
    compilers: [DEFAULT_COMPILER_SETTINGS],
  },

  watcher: {
    test: {
      tasks: [{ command: 'test', params: { testFiles: ['{path}'] } }],
      files: ['./test/**/*'],
      verbose: true,
    },
  },
}
