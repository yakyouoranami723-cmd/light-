# RAIMEI WORLD P4：既存Light OS接続前監査メモ v0.1

- 更新日：2026-12-11 JST
- 目的：RAIMEI WORLDを既存Light OSのFirebaseへ接続する前に、実際の本体コード・認証・データ・Rulesの現状と不足資料を整理する。
- 判定：**静的監査の一次調査。Firebase本番環境の状態確認・Rules Emulator検証・データ読み取りは未実施。**
- 禁止事項：この監査段階では本番Firestore/RTDBへの書き込み、Rules変更、既存データ削除、Authアカウント変更、デプロイを行わない。

## 1. 対象リポジトリの切り分け

### RAIMEI WORLD
- Repository：`yakyouoranami723-cmd/light-`
- World試作は `raimei-world-p0/` 〜 `raimei-world-p3/` に分離。
- ルート `index.html` はWorld/Light OS本体の現行ソースではない。プレースホルダーFirebase設定を含む簡易チャット雛形なので、本体監査対象にしない。
- P0〜P3はFirebase/Auth/Firestore/RTDBへ接続していない。

### Light OS本体
- Repository：`yakyouoranami723-cmd/light-only`、branch `main`。
- main treeで確認できたファイルは `index.html`、`admin.html`、`3D-light`。Firestore Rules、Firebase設定ファイル、Functions、Indexes、Storage RulesはこのGitHub treeに存在しない。
- mainの現行取得ファイル：
  - `index.html` blob SHA：`66089556d2ec3a575dc93f466ab0c522599b2e15`
  - `admin.html` blob SHA：`309386eb7fce023d60a423155f93592920bfa0e3`
  - main HEAD：`2a3d49ad1cb59ec6c18224100c19702cc7aea1ee`
- リポジトリのコードはFirebase project ID `light-65413` を参照する。

## 2. 現行Light OSコードから確認できた構成

- Firebase JS SDK 12.19.0を使用。
- 学生側 `index.html` は Firebase App / Firestore / Authentication / App Check / Firebase AI Logic をimport。
- 管理者側 `admin.html` は Firebase App / Firestore / Authentication をimport。
- 学生側AIはFirebase AI Logic経由。確認した現行HTMLにはCloud Functions SDK呼び出し・Realtime Database SDK呼び出しは見当たらない。
- 主なFirestoreコレクション（コードから静的抽出）：`light_users`、`light_bands`、`light_band_members`、`light_people_index`、`light_brains`、`light_memories`、`light_memory_files`、`light_memory_candidates`、`light_memory_suppressions`、`light_documents`、`light_images`、`light_relations`、`light_history`、`light_history_edits`、`light_change_requests`、`light_error_logs`、`light_timetable`、`light_timetable_changes`、`light_avatar_config`、`light_avatar_files`、`light_public_settings`、`light_ai_providers`、`light_admins`。
- 写真/PDF/アバターの一部はFirestoreのchunksサブコレクションへ分割保存するコードがある。
- App Check初期化コードは存在するが、Firebase Console側のMonitoring/Enforced状態、登録済みWebアプリ、実機トークン動作は未確認。
- 現行コードの確認だけでは、Realtime Databaseがプロジェクトで有効か、使用可能か、無料枠内かは判断できない。

## 3. 最優先のセキュリティ確認事項

### 3-1. ログイン資格情報の保存・参照経路（高優先度）
現行HTMLでは、ログインに使う `key` をFirebase Authenticationのパスワード引数に使う処理、`localStorage['light_last_login']` へ保存する処理、`light_people_index` へ `userKey` として書き込む処理が確認できる。

Libraryに保存されている2026-10-11更新のRules草案 `firestore(3).rules` では、`light_people_index` を同じバンドの認証済みメンバーが読める条件がある。コード上の `userKey` がログイン用資格情報と同じ値であり、かつこのRules草案が本番適用中なら、同じバンドの利用者へ資格情報が露出する可能性がある。

- これは**本番Rulesで実際に有効か未確認の条件付き重大リスク**。現時点で漏えい発生を断定しない。
- 本番接続前に、現行Rulesの実物と `light_people_index` の実データ項目を確認する。
- Worldの公開プロフィール・presence・共有一覧には、合言葉、パスワード、旧userKeyを絶対に複製しない。World側の利用者参照はFirebase Auth UIDを基本に設計する。
- 既存Light OSのログイン方式をこの監査で変更しない。移行・変更は別計画、バックアップ、本人確認、明示了承が必要。

### 3-2. Rulesの正本がGitHub上にない
- `light-only/main` に `firestore.rules`、`firebase.json`、`.firebaserc`、`firestore.indexes.json`、`storage.rules` が存在しない。
- Libraryには2026-10-11更新のRules草案があるが、Firebase Consoleへ現在適用されているRulesと同一とは証明できない。
- したがって、コードとRulesの完全な整合、実際の許可/拒否、既存のSecurity Rules状態は未確定。

### 3-3. データ・運用状態
- GitHubコードは静的ソースであり、実Firestoreのコレクション・文書・サブコレクションの全件状態は示さない。
- Authユーザー一覧、管理者UID、App Check enforcement、Firebase料金プラン、Firestore Indexesの現状は未確認。
- 既存データ・Authenticationユーザーを削除しない。名前や古いIDだけでテストデータと決めつけない。

## 4. World側の接続設計方針（提案）

1. Light OSと同じFirebase Auth UIDで利用者を識別する方針は維持する。World専用の別アカウントは作らない。
2. Worldプロフィール・アバター・称号・進行状態はLight OSの個人記憶・会話・バンド記録と分離した専用領域に置く。
3. Worldのオンライン状態・現在マップ・一時位置は、永続プロフィールと分ける。RTDBが実際に利用可能か、Firestoreで足りるかを負荷・無料枠と合わせて比較してから採用する。
4. Light/Oto/Trial Zeroの会話内容や個人記憶をWorldの公開プロフィールや共有一覧へ自動コピーしない。
5. 初期World公開で必要な最小データだけを定義し、広場のオンライン表示・プロフィール・presenceの公開項目をallowlist化する。
6. Firestore Rulesは既存Light OSのRulesを緩めず、World専用パスを追加する方式を第一候補にする。具体的なパス名・ルールは現行Rulesと照合後に確定する。

## 5. P4の次の作業順

- [ ] Firebase Consoleから現在適用中のFirestore Rules全文を読み取り専用で取得し、保存済み草案と比較する。
- [ ] Firebase ConsoleでAuthenticationの有効プロバイダー・既存Auth UIDの状態を確認する。アカウント変更はしない。
- [ ] App CheckのWebアプリ登録・APIごとのMonitoring/Enforced状態を確認する。
- [ ] Firebase料金プランと、Realtime Databaseの有無・設定・利用可否を確認する。
- [ ] 現行IndexesとRules、学生/管理者コードのクエリ・書き込み項目を突合する。
- [ ] World専用データモデルとRulesの許可/拒否表を作成する。
- [ ] Firebase Emulatorまたは隔離したテスト環境で正負のテストを行う。
- [ ] ユーザーの明示了承後に限り、Worldの認証・データ接続を小さく実装する。

## 6. 現時点の結論

P3のiPhone実機QA完了により、Worldの基本UI試作はP4準備へ進める状態になった。一方、Light OS本体とのFirebase接続はまだ安全に開始できない。理由は、Rulesの本番正本がGitHubに存在せず、LibraryのRules草案が本番適用中か確認できず、資格情報の扱いに条件付きの重大リスクが見つかったため。

次に必要なのは、**Firebase Consoleで現在適用中のFirestore Rulesを読み取り専用で確認すること**。ここが取れれば、コードとの照合とWorld専用Rules設計を続けられる。
