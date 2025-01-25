# SETUP

#### Start chain

`npm run chain`

#### Start contract

`npm run contract`

#### Configure metamask

Configure custom chain:

-   Name: Custom, eg. Hardhat Localhost
-   Default RPC URL: 127.0.0.1:8545
-   Chain ID: 31337

## Run

npx hardhat run ./scripts/\*.ts --network localhost


## Reset Chain
```
$ npx hardhat clean
$ npx hardhat console
> await network.provider.request({method: "hardhat_reset", params: []});
```