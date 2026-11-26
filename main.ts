// The Painfully Honest Out-of-Office — a painfully honest
// out-of-office reply. make.fun entry for
// u-po-pu-the-painfully-honest-out-of-office-63e7ca0b.
// Writes the reply, one line, to /output/entry.txt.
//
// The reply is funny because it is honest about what every
// out-of-office really means: the author is not on holiday,
// they are hiding from the inbox, and any email containing
// the words "quick question" will be deleted unread. The
// author will be back. The inbox will not miss them — it
// never does, because inboxes do not miss anyone.

import { mkdirSync, writeFileSync } from "node:fs";

const reply =
  "Out of office: I am not on holiday, I am hiding from this inbox, and any email with the words 'quick question' gets deleted unread. I will be back. The inbox will not miss me.";

const MAX = 200;

if (reply.length < 1 || reply.length > MAX) {
  throw new Error(`reply must be 1-${MAX} characters; got ${reply.length}`);
}
if (reply.trim() === "" || reply.includes("\n")) {
  throw new Error("reply must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", reply, "utf8");
console.log(`wrote /output/entry.txt (${reply.length} characters)`);
console.log(reply);
