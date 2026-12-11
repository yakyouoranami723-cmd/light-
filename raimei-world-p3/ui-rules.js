(() => {
  'use strict';

  // All entries are fabricated demo records. No real user data is read.
  const SELF_PROFILE = Object.freeze({
    id: 'self',
    nickname: 'あなた',
    avatar: 'YOU',
    status: '操作テスト中',
    map: '広場',
    bio: 'これは自分のプロフィール用ダミーデータです。',
    badge: 'テスト参加者',
    isSelf: true
  });

  const MOCK_OTHER_USERS = Object.freeze([
    Object.freeze({
      id: 'sample-a', nickname: 'サンプルA', avatar: 'A',
      status: '資料を見ています', map: 'アーカイブ',
      bio: 'プロフィールカードの表示確認用サンプルです。',
      badge: 'テスト参加者', isSelf: false
    }),
    Object.freeze({
      id: 'sample-b', nickname: 'サンプルB', avatar: 'B',
      status: 'スタジオにいます', map: 'スタジオ',
      bio: '実際の利用者ではないダミーアカウントです。',
      badge: '試作メンバー', isSelf: false
    }),
    Object.freeze({
      id: 'sample-c', nickname: 'サンプルC', avatar: 'C',
      status: '広場を探索中', map: '広場',
      bio: 'オンライン一覧とカード遷移のテスト用です。',
      badge: 'サンプル', isSelf: false
    })
  ]);

  const PUBLIC_FIELDS = Object.freeze([
    'id', 'nickname', 'avatar', 'status', 'map', 'bio', 'badge', 'isSelf'
  ]);

  function getOnlineUsers(selfProfile = SELF_PROFILE) {
    return [selfProfile, ...MOCK_OTHER_USERS].map(user => ({ ...user }));
  }

  function makeStatusUpdate(profile, message) {
    const normalized = String(message ?? '')
      .replace(/\\r\\n?/g, '\\n')
      .trim()
      .slice(0, 60);
    return { ...profile, status: normalized };
  }

  function findPublicProfile(users, userId) {
    if (!Array.isArray(users)) return null;
    const user = users.find(item => item && item.id === userId);
    if (!user) return null;
    return PUBLIC_FIELDS.reduce((result, field) => {
      if (Object.prototype.hasOwnProperty.call(user, field)) result[field] = user[field];
      return result;
    }, {});
  }

  window.RaimeiWorldUiRules = Object.freeze({
    SELF_PROFILE,
    MOCK_OTHER_USERS,
    getOnlineUsers,
    makeStatusUpdate,
    findPublicProfile
  });
})();