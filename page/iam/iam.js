app.controller("iam", function ($scope, i18nService) {

    var t = i18nService.t;

    // §1 hero: the checks one sign-in passes, in LoginPolicy order
    $scope.checks = [
        {ph: 'beforeLogin', k: 'black', v: '10.0.0.0/8'},
        {ph: 'beforeLogin', k: 'time', v: 'Mon–Fri 08:00–20:00'},
        {ph: 'beforeLogin', k: 'region', v: '—'},
        {ph: 'beforeIssueToken', k: 'session', v: '1 / 3'},
        {ph: 'beforeIssueToken', k: 'pwd', v: '23 / 90 d'},
        {ph: 'beforeIssueToken', k: 'mfa', v: 'Passkey'}
    ].map(function (c) {
        c.name = t('iam.hero.chk.' + c.k);
        return c;
    });

    // §2 the eight menus under Identity & Access
    $scope.menus = [
        {icon: '🛡️', tag: 'Policy', k: 'policy'},
        {icon: '🔑', tag: 'WebAuthn', k: 'passkey'},
        {icon: '🗂️', tag: 'LDAP · AD', k: 'dir'},
        {icon: '🔌', tag: 'Okta · Entra', k: 'scim'},
        {icon: '🧬', tag: 'Model', k: 'model'},
        {icon: '🔍', tag: 'Inspector', k: 'inspect'},
        {icon: '🧑‍💼', tag: 'Delegated', k: 'admin'},
        {icon: '🧮', tag: 'Row', k: 'row'}
    ].map(function (m) {
        m.title = t('iam.menu.' + m.k + '.t');
        m.desc = t('iam.menu.' + m.k + '.p');
        return m;
    });

    // §3 security policy: the four steps of the form
    $scope.steps = [1, 2, 3, 4].map(function (i) {
        return {title: t('iam.sec.s' + i + '.t'), desc: t('iam.sec.s' + i + '.p')};
    });

    // §4 passkeys
    $scope.pkPoints = [
        {icon: '🔐', k: 1}, {icon: '🧱', k: 2}, {icon: '📌', k: 3}, {icon: '🙋', k: 4}
    ].map(function (p) {
        p.title = t('iam.pk.p' + p.k + '.t');
        p.desc = t('iam.pk.p' + p.k + '.p');
        return p;
    });

    // §5 directory sources and a sync log mockup
    $scope.sources = ['LDAP', 'Active Directory', t('iam.dir.dingtalk'), t('iam.dir.wecom'), t('iam.dir.feishu')];
    $scope.syncLog = [
        {src: 'corp-ad', run: t('iam.dir.log.dry'), c: 12, u: 3, d: 1, st: 'SUCCESS', color: 'g'},
        {src: 'corp-ad', run: t('iam.dir.log.sched'), c: 12, u: 3, d: 1, st: 'SUCCESS', color: 'g'},
        {src: 'feishu', run: t('iam.dir.log.manual'), c: 4, u: 0, d: 0, st: 'PARTIAL', color: 'y'}
    ];

    // §6 model config: field permission scenes / levels, data scopes
    $scope.scenes = ['list', 'detail', 'export', 'add', 'edit'].map(function (k) { return t('iam.fp.scene.' + k); });
    $scope.levels = [
        {k: 'hide', color: 'k'}, {k: 'mask', color: 'v'}, {k: 'ro', color: 'y'}, {k: 'req', color: 'g'}
    ].map(function (l) {
        l.name = t('iam.fp.lv.' + l.k);
        l.desc = t('iam.fp.lv.' + l.k + '.p');
        return l;
    });
    $scope.scopes = [1, 2, 3, 4, 5, 6, 7].map(function (i) { return t('iam.dp.scope' + i); });

    // §9 LoginPolicy hooks
    $scope.hooks = ['beforeLogin', 'beforeIssueToken', 'validateNewPassword', 'afterPasswordChange'].map(function (h, i) {
        return {name: h, desc: t('iam.how.h' + (i + 1))};
    });
});
