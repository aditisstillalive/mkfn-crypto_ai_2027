// mkfn-crypto_ai_2027: writes one bold, specific, plausible 2027 crypto+AI prediction.
// Gate: /output/entry.txt, UTF-8, 1..200 characters. One statement, concrete outcome, no hedge.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 200;

// Pass 1 shortlist: each names a mechanism and a measurable outcome.
const CANDIDATES: string[] = [
  // Pass 2: same mechanism (HTTP 402 pay-per-call) and measurable outcome, tighter, more margin under 200.
  // Review 2: "by count" makes the claim measurable; explorers hiding them is the surprising second-order outcome.
  "By December 2027, AI agents paying each other per API call over HTTP 402 will be most stablecoin transactions on Base by count, and block explorers will hide them by default.",
  "In 2027 an AI agent holding its own wallet will earn $1 million in a single month selling inference and data to other agents, and no human will own a share of it.",
  "By the end of 2027, the largest buyer of GPU compute on decentralized markets will be autonomous agents spending their own USDC earnings.",
  "In 2027 a top-10 DeFi protocol will be governed by AI agent delegates who cast more on-chain votes than all its human token holders combined.",
  "By late 2027, every major AI lab will sign model outputs on-chain, and an unsigned video will be treated as fake by default on the biggest platforms.",
];

const PICK = 0;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const entry = CANDIDATES[PICK].trim();
if (entry.length < 1 || [...entry].length > LIMIT) throw new Error(`length ${[...entry].length} > ${LIMIT}`);
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`${[...entry].length} chars: ${entry}`);
