# GitHub講座 進行ガイド(発表者用)
対象: 完全初心者 / テーマ: `git add` → `git commit` → `git push`

---

## 使うアプリ:「やることノート」

`index.html` / `style.css` / `script.js` / `README.md` の4ファイル構成。
ファイルが分かれているので「この機能はこのファイル」と説明しやすく、
コミットを段階的に分けるデモにも使えます。

---

## 進行の流れ(目安 30〜40分)

### ステップ0. 準備(5分)
1. GitHubで空のリポジトリを作成する(例: `todo-notebook`)
   - 「Add a README」はチェックしない(あとで自分のREADMEを使うため)
2. 受講者の手元に、あらかじめ配布した4ファイルを用意させる
   - フォルダ構成をスライドで見せながら「このファイルたちを1つのフォルダに入れてね」と説明

### ステップ1. ローカルリポジトリの作成(5分)
```bash
cd todo-app          # フォルダに移動
git init              # ここで「フォルダをGitの管理下に置く」と説明
git status            # 何が変更されているか見せる(全部 untracked のはず)
```
> 話すポイント: `git init` は「このフォルダの変更履歴を記録し始めます」という宣言。

### ステップ2. 最初のコミット(10分) — ここが本編
```bash
git add index.html
```
> 話すポイント: `index.html`(画面の骨組み)だけを「ステージ」に乗せる。
> `git status` で見せると、`index.html` だけが緑色(staged)になっているのが分かる。

```bash
git status             # index.html だけ staged、他は untracked
git commit -m "画面の骨組みを追加"
```
> 話すポイント: commit = 「ここまでの変更を1つの区切りとして記録する」。
> `-m` の後ろがコミットメッセージ。あとで見返す人(未来の自分)へのメモ。

続けて残りのファイルも同様に:
```bash
git add style.css
git commit -m "見た目のスタイルを追加"

git add script.js
git commit -m "タスクの追加・完了機能を追加"

git add README.md
git commit -m "READMEを追加"
```
> ここで「まとめて `git add .` で全部ステージに乗せることもできるよ」と補足すると理解が深まる。

```bash
git log --oneline      # コミットが積み重なっている様子を見せる
```

### ステップ3. GitHubへ接続してpush(10分)
```bash
git remote add origin https://github.com/<ユーザー名>/todo-notebook.git
git branch -M main
git push -u origin main
```
> 話すポイント:
> - `remote add origin` = 「このローカルの履歴を、GitHub上のこのリポジトリと紐づける」
> - `push` = 「ローカルに記録した履歴(コミット)をGitHubに送る」
> - ブラウザでGitHubのリポジトリページをリロードして、4ファイルとコミット履歴が反映されているのを一緒に確認する ← 一番盛り上がるポイント

### ステップ4. 受講者に実践させる(残り時間)
- 各自 `index.html` の `<title>` やタスクの初期データ(`script.js` の `tasks` 配列)を書き換えさせる
- `git add` → `git commit` → `git push` を自分の手で1回通しでやらせる
- GitHub上で自分のコミットが反映されるのを確認させる

---

## つまずきやすいポイント & 対処

| 症状 | 説明 |
|---|---|
| `git push` で認証エラー | パスワード認証は廃止済み。Personal Access Token か GitHub CLI (`gh auth login`) を案内 |
| `git commit` で名前/メール未設定エラー | `git config --global user.name "名前"` / `user.email "メール"` を先に実行させる |
| `main` か `master` かで混乱 | 新しいリポジトリは基本 `main`。`git branch -M main` で統一 |
| ファイルが `git add` できない | `cd` で正しいフォルダにいるか `pwd` で確認させる |

---

## 補足: 1コミット1ファイルにした理由
本番の開発では「意味のあるまとまりごとにコミットする」のが基本です。
今回はあえて1ファイル=1コミットにすることで、
「このコードの変更が、このコミットに対応している」という感覚を
初心者にも直感的につかんでもらう狙いがあります。
