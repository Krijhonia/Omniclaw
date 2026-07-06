#!/usr/bin/env bun
// Yeh shebang line ensure karti hai ki script natively Bun runtime ke through run ho.

import { Command } from "commander";
import { runWakeup } from "./tui/wakeup";
// Commander package se 'Command' class ko import kar rahe hain CLI structure banane ke liye.

const program = new Command();
// Naya command instance create kiya hai. Yeh humare pure CLI app ka main base hoga.

program.name("omniclaw-build").description("OmniClaw cli").version("1.0.0");
// Yahan hum apne CLI tool ka naam, description, aur version set kar rahe hain.

program
  .command("wakeup")
  .description("Show the banner and pick cli or telegram mode ")
  .action(async () => {
    // Yahan .action() method define karta hai ki jab user "wakeup" run kare toh kya hona chahiye.
    // Humne ek async function banaya hai taaki future mein aaram se API calls ya prompts handle kar sakein.
    await runWakeup()
    // Yeh console log confirm karta hai ki command successfully trigger ho gayi hai.
  });

// process.argv terminal me pass kiye gaye raw arguments ko read karta hai (jaise: bun run index.ts wakeup)
// parseAsync use karna best practice hai kyunki humara action function async hai.
await program.parseAsync(process.argv);
