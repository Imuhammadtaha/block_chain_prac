import React, { useState, useEffect } from "react";
import Web3 from "web3";
import SimpleStorage from "./abis/SimpleStorage.json";

function App() {
  const [account, setAccount] = useState("");
  const [contract, setContract] = useState(null);
  const [data, setData] = useState("");
  const [inputData, setInputData] = useState("");

  useEffect(() => {
    async function loadWeb3() {
      if (window.ethereum) {
        const web3 = new Web3(window.ethereum);
        await window.ethereum.request({ method: "eth_requestAccounts" });
        const accounts = await web3.eth.getAccounts();
        setAccount(accounts[0]);

        const networkId = await web3.eth.net.getId();
        console.log("Network ID:", networkId);

        const networkData = SimpleStorage.networks[networkId];
        console.log("Network Data:", networkData);

        if (networkData) {
          const contract = new web3.eth.Contract(
            SimpleStorage.abi,
            networkData.address
          );
          setContract(contract);
          try {
            const data = await contract.methods.getData().call();
            setData(data);
          } catch (error) {
            console.error("Error fetching data:", error);
          }
        } else {
          alert("Smart contract not deployed to detected network.");
        }
      } else {
        alert("Please install MetaMask.");
      }
    }
    loadWeb3();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!contract) {
      alert("Contract not loaded correctly.");
      return;
    }
    try {
      await contract.methods.setData(inputData).send({ from: account });
      const updatedData = await contract.methods.getData().call();
      setData(updatedData);
    } catch (error) {
      console.error("Error interacting with contract:", error);
      alert("Error interacting with contract. Check console for details.");
    }
  };

  return (
    <div className="App">
      <h1>Simple DApp</h1>
      <p>Your Account: {account}</p>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={inputData}
          onChange={(e) => setInputData(e.target.value)}
        />
        <button type="submit">Set Data</button>
      </form>
      <h2>Stored Data: {data}</h2>
    </div>
  );
}

export default App;
