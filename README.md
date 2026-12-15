# math-b

JavaScript の標準 `Math` オブジェクトを拡張する、軽量・依存ゼロの数学ユーティリティライブラリです。BigInt を用いた任意桁の円周率計算、統計、整数論（素数・素因数分解・GCD/LCM）、角度変換を手軽に利用できます。

- **Demo & Playground**: https://doraelove9.github.io/math-b/
- **Repository**: https://github.com/doraelove9/math-b

## 導入方法

### ブラウザ / GitHub Pages

HTML に `math-b.js` を読み込むだけで、グローバルの `Math` オブジェクトに各メソッドが追加されます。

```html
<script src="https://doraelove9.github.io/math-b/math-b.js"></script>
```

またはローカル配置の場合：

```html
<script src="./math-b.js"></script>
```

### Node.js

```js
require('./math-b.js');

console.log(Math.bPi(50));
console.log(Math.breaknum(360)); // [2, 2, 2, 3, 3, 5]
```

## API リファレンス

| メソッド | 説明 | 戻り値 |
| --- | --- | --- |
| `Math.bPi(digits = 100)` | BigInt とマチンの公式を使い、指定した小数桁数の円周率 $\pi$ を計算します。 | `string` |
| `Math.Balance(...nums)` | 渡された数値の算術平均（平均値）を返します。 | `number` |
| `Math.GCD(...nums)` | 渡された整数群の最大公約数を返します。 | `number` |
| `Math.LCM(...nums)` | 渡された整数群の最小公倍数を返します。 | `number` |
| `Math.prime(type, n)` | `type === 'num'` で `n` 番目の素数、`type === 'check'` で素数判定を返します。 | `number \| boolean` |
| `Math.breaknum(n)` | 整数 `n`（2以上）を素因数分解し、昇順の配列で返します。 | `number[]` |
| `Math.radToDeg(rad)` | ラジアンを度数法（deg）に変換します。 | `number` |
| `Math.degToRad(deg)` | 度数法（deg）をラジアン（rad）に変換します。 | `number` |

## 使用例

```js
// BigInt で小数点以下 20 桁の π を取得
Math.bPi(20); // "3.14159265358979323846"

// 平均値
Math.Balance(10, 20, 30, 40); // 25

// 最大公約数・最小公倍数
Math.GCD(12, 18, 24); // 6
Math.LCM(4, 6, 8);    // 24

// 素数関連
Math.prime('num', 10);   // 29
Math.prime('check', 29); // true

// 素因数分解
Math.breaknum(360); // [2, 2, 2, 3, 3, 5]

// 角度変換
Math.radToDeg(Math.PI); // 180
Math.degToRad(180);     // 3.141592653589793
```
