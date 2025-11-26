import { ethers } from "hardhat";
import * as dotenv from "dotenv";

dotenv.config();

async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying contracts...");
  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("Account balance:", ethers.formatEther(balance), "ETH");

  // Deploy GradingSystem
  console.log("\nDeploying GradingSystem...");
  const GradingSystem = await ethers.getContractFactory("GradingSystem");
  const gradingSystem = await GradingSystem.deploy();
  await gradingSystem.waitForDeployment();
  const gradingSystemAddress = await gradingSystem.getAddress();
  console.log("GradingSystem deployed to:", gradingSystemAddress);

  // Deploy GradeStorage
  console.log("\nDeploying GradeStorage...");
  const GradeStorage = await ethers.getContractFactory("GradeStorage");
  const gradeStorage = await GradeStorage.deploy();
  await gradeStorage.waitForDeployment();
  const gradeStorageAddress = await gradeStorage.getAddress();
  console.log("GradeStorage deployed to:", gradeStorageAddress);

  // Deploy VerificationSystem
  console.log("\nDeploying VerificationSystem...");
  const VerificationSystem = await ethers.getContractFactory("VerificationSystem");
  const verificationSystem = await VerificationSystem.deploy();
  await verificationSystem.waitForDeployment();
  const verificationSystemAddress = await verificationSystem.getAddress();
  console.log("VerificationSystem deployed to:", verificationSystemAddress);

  // Summary
  console.log("\n" + "=".repeat(60));
  console.log("Deployment Summary");
  console.log("=".repeat(60));
  console.log("GRADING_SYSTEM:", gradingSystemAddress);
  console.log("GRADE_STORAGE:", gradeStorageAddress);
  console.log("VERIFICATION_SYSTEM:", verificationSystemAddress);
  console.log("=".repeat(60));

  // Save addresses to .env format
  console.log("\nAdd these to your .env file:");
  console.log(`GRADING_SYSTEM_ADDRESS=${gradingSystemAddress}`);
  console.log(`GRADE_STORAGE_ADDRESS=${gradeStorageAddress}`);
  console.log(`VERIFICATION_SYSTEM_ADDRESS=${verificationSystemAddress}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });