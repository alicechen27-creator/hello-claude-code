const args = process.argv.slice(2);

if (args[0] === "--help") {
  console.log(`用法:
  node hello.js [name]
  node hello.js --bye [name]

參數:
  --bye   改為道別模式
  name    要打招呼的對象（可省略）

範例:
  node hello.js          # 輸出: Hello, World!
  node hello.js Alice    # 輸出: Hello, Alice!
  node hello.js --bye    # 輸出: Goodbye, World!
  node hello.js --bye Alice  # 輸出: Goodbye, Alice!`);
  process.exit(0);
}

if (args[0] === "--bye") {
  const name = args[1] || "World";
  console.log(`Goodbye, ${name}!`);
} else {
  const name = args[0] || "World";
  console.log(`Hello, ${name}!`);
}
