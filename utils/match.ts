/**
 * Levenshtein 编辑距离
 */
function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (a[i - 1] === b[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]) + 1;
      }
    }
  }
  return dp[m][n];
}

/**
 * 菜品名称模糊匹配
 * - 空查询匹配全部
 * - 子串包含匹配
 * - 单字容错 (Levenshtein ≤ 1)
 */
export function matchName(name: string, query: string): boolean {
  const n = name.toLowerCase();
  const q = query.toLowerCase().trim();
  if (!q) return true;
  if (n.includes(q)) return true;
  if (levenshtein(n, q) <= 1) return true;
  return false;
}
