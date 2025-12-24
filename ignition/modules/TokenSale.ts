import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";
import GrowFi from "./GrowFi.js";

export default buildModule("TokenSaleModule", (m) => {
  const growFi = m.contract("MyToken", ["GrowFi", "GFI", 18n]);
  const tokenSale = m.contract("TokenSale", [growFi]);

  const amount = 50n * 10n ** 18n; // 50 GFI (BigInt)

  m.call(growFi, "transfer", [tokenSale, amount]);

 return { growFi, tokenSale };
});
