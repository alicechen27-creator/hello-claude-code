const arg = process.argv[2];

if (arg === "--help") {
  console.log(`用法:
  node hello.js [name]

參數:
  name    要打招呼的對象（可省略）

範例:
  node hello.js          # 輸出: Hello, World!
  node hello.js Alice    # 輸出: Hello, Alice!`);
  process.exit(0);
}

const name = arg || "World";
console.log(`Hello, ${name}!`);
