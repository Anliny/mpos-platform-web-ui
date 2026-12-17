import test from 'node:test';
import assert from 'node:assert/strict';
import { authenticateAccount, validateLoginForm } from './authValidation';

test('validateLoginForm rejects empty and short fields', () => {
  const empty = validateLoginForm('', '', 'zh');
  assert.equal(empty.valid, false);
  assert.equal(empty.fieldErrors.account, '请输入账号');
  assert.equal(empty.fieldErrors.password, '请输入密码');

  const shortAccount = validateLoginForm('a', '123456', 'zh');
  assert.equal(shortAccount.valid, false);
  assert.ok(shortAccount.fieldErrors.account);

  const shortPwd = validateLoginForm('admin', '123', 'en');
  assert.equal(shortPwd.valid, false);
  assert.ok(shortPwd.fieldErrors.password);

  const emptyTh = validateLoginForm('', '', 'th');
  assert.equal(emptyTh.valid, false);
  assert.equal(emptyTh.fieldErrors.account, 'กรุณากรอกชื่อผู้ใช้');
  assert.equal(emptyTh.fieldErrors.password, 'กรุณากรอกรหัสผ่าน');
});

test('validateLoginForm accepts valid account and password', () => {
  const res = validateLoginForm('admin', '123456', 'zh');
  assert.equal(res.valid, true);
  assert.deepEqual(res.fieldErrors, {});
});

test('authenticateAccount verifies demo credentials and rejects mismatches', () => {
  const ok = authenticateAccount('admin', '123456');
  assert.ok(ok);
  assert.equal(ok.account, 'admin');

  const trimmed = authenticateAccount('  admin  ', '123456');
  assert.ok(trimmed);
  assert.equal(trimmed.account, 'admin');

  assert.equal(authenticateAccount('admin', 'wrong-pass'), null);
  assert.equal(authenticateAccount('unknown', '123456'), null);
});
