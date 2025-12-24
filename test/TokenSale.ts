import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { parseEther } from "viem";
import { network } from "hardhat";

describe("GrowFi", async function () {
  const { viem } = await network.connect();
  const [owner, buyer] = await viem.getWalletClients();
  const publicClient = await viem.getPublicClient();

  it("Should Purchase Tokens Successfully", async function () {
    const GrowFi = await viem.deployContract("MyToken", ["GrowFi", "GFI", 18]);
    const TokenSale = await viem.deployContract("TokenSale", [GrowFi.address]);

    const tokenforsale = parseEther("50");
    await GrowFi.write.transfer([TokenSale.address, tokenforsale]);

    const purchaseAmount = parseEther("1");
    await TokenSale.write.purchase([], {account: buyer.account, value: purchaseAmount });

    const buyerBalance = await GrowFi.read.balanceOf([buyer.account.address]);
    assert.equal(buyerBalance, parseEther("1"));
  });
});
