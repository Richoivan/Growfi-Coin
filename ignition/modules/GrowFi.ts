import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("GrowFiModule", (m) => {
  const token = m.contract("MyToken", ["GrowFi", "GFI", 18n]);
  return { token };
});
