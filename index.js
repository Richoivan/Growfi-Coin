document.addEventListener("DOMContentLoaded", () => {

  let provider;
  let signer;
  let tokenSaleContract;
  let tokenSaleAddress;

  // === DOM ELEMENTS (HARUS SAMA DENGAN index.html) ===
  const connectwalletbtn = document.getElementById("connectwalletbtn");
  const walletaddress   = document.getElementById("walletaddress");
  const buyTokensBtn    = document.getElementById("buyTokensBtn");
  const ethAmount       = document.getElementById("ethAmount");
  const statusMessage   = document.getElementById("statusMessage");

  // === SAFETY CHECK (INI MENCEGAH ERROR addEventListener) ===
  if (
    !connectwalletbtn ||
    !walletaddress ||
    !buyTokensBtn ||
    !ethAmount ||
    !statusMessage
  ) {
    console.error("❌ DOM element not found. Check HTML IDs.");
    return;
  }

  // === HELPER ===
  function showStatus(message, type = "info") {
    statusMessage.className = "text-center mt-2 alert alert-" + type;
    statusMessage.textContent = message;
  }

  // === LOAD DEPLOYED ADDRESS ===
  async function loadDeployedAddress() {
    const response = await fetch("src/abis/deployed_addresses.json");
    const addresses = await response.json();
    tokenSaleAddress = addresses["TokenSaleModule#TokenSale"];
  }

  // === CONNECT WALLET ===
  async function connectWallet() {
    if (!window.ethereum) {
      showStatus("MetaMask is not installed.", "warning");
      return;
    }

    try {
      provider = new ethers.BrowserProvider(window.ethereum);
      await provider.send("eth_requestAccounts", []);
      signer = await provider.getSigner();

      const address = await signer.getAddress();
      walletaddress.textContent = "Connected: " + address;

      connectwalletbtn.textContent = "Wallet Connected";
      buyTokensBtn.disabled = false;

      await loadDeployedAddress();
      showStatus("Wallet connected successfully!", "success");
    } catch (error) {
      console.error(error);
      showStatus("Failed to connect wallet.", "danger");
    }
  }

  // === BUY TOKENS ===
  async function buyTokens() {
    if (!tokenSaleAddress) {
      showStatus("Token Sale contract not found.", "danger");
      return;
    }

    if (!ethAmount.value || ethAmount.value <= 0) {
      showStatus("Enter valid ETH amount.", "warning");
      return;
    }

    try {
      buyTokensBtn.disabled = true;
      buyTokensBtn.textContent = "Processing...";
      showStatus("Sending transaction...", "info");

      const res = await fetch("src/abis/TokenSale.json");
      const artifact = await res.json();

      tokenSaleContract = new ethers.Contract(
        tokenSaleAddress,
        artifact.abi,
        signer
      );

      const tx = await tokenSaleContract.purchase({
        value: ethers.parseEther(ethAmount.value)
      });

      await tx.wait();
      showStatus("Tokens purchased successfully!", "success");
    } catch (error) {
      console.error(error);
      showStatus("Transaction failed.", "danger");
    } finally {
      buyTokensBtn.textContent = "Buy Tokens";
      buyTokensBtn.disabled = false;
    }
  }

  // === EVENT LISTENERS (AMAN, TIDAK NULL) ===
  connectwalletbtn.addEventListener("click", connectWallet);
  buyTokensBtn.addEventListener("click", buyTokens);

});
