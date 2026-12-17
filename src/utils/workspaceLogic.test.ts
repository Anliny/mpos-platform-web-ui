import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createInitialMembers,
  createInitialProducts,
} from '../data/workspaceData';
import {
  buildMemberDetailProfile,
  filterMemberCoupons,
  formatPhoneDisplay,
} from '../data/memberDetailData';
import {
  createEmptySingleItemFilter,
  createInitialSingleItems,
  filterSingleItems,
} from '../data/singleItemData';
import {
  buildPaginationTokens,
  filterMembers,
  filterProducts,
  paginateItems,
  parseJumpPage,
} from './workspaceLogic';

test('createInitialProducts builds 73 rows starting with PN00000277', () => {
  const products = createInitialProducts();
  assert.equal(products.length, 73);
  assert.equal(products[0].sku, 'PN00000277');
  assert.equal(products[0].name.zh, '柠檬水');
  assert.equal(products[9].sku, 'PN00000286');
  assert.equal(products[9].status, 'unlisted');
});

test('filterProducts supports AND and OR conditions', () => {
  const products = createInitialProducts();

  const lemonItems = filterProducts(
    products,
    [{ id: '1', field: 'name', value: '柠檬' }],
    'and',
    'zh'
  );
  assert.ok(lemonItems.length >= 2);
  assert.ok(lemonItems.every((p) => p.name.zh.includes('柠檬')));

  const andRestricted = filterProducts(
    products,
    [
      { id: '1', field: 'category', value: '港式明炉烧味' },
      { id: '2', field: 'status', value: 'unlisted' },
    ],
    'and',
    'zh'
  );
  assert.ok(andRestricted.length >= 1);
  assert.ok(
    andRestricted.every(
      (p) => p.category.zh === '港式明炉烧味' && p.status === 'unlisted'
    )
  );

  const orCombined = filterProducts(
    products,
    [
      { id: '1', field: 'sku', value: 'PN00000277' },
      { id: '2', field: 'sku', value: 'PN00000281' },
    ],
    'or',
    'zh'
  );
  assert.equal(orCombined.length, 2);
});

test('paginateItems slices rows and clamps current page', () => {
  const products = createInitialProducts();
  const page1 = paginateItems(products, 1, 10);
  assert.equal(page1.total, 73);
  assert.equal(page1.totalPages, 8);
  assert.equal(page1.rows.length, 10);
  assert.equal(page1.rows[0].sku, 'PN00000277');

  const page8 = paginateItems(products, 8, 10);
  assert.equal(page8.rows.length, 3);

  const clamped = paginateItems(products, 99, 10);
  assert.equal(clamped.currentPage, 8);
});

test('buildPaginationTokens matches AntD compact page distribution', () => {
  assert.deepEqual(buildPaginationTokens(1, 8), [
    1,
    2,
    3,
    4,
    5,
    'ellipsis-right',
    8,
  ]);
  assert.deepEqual(buildPaginationTokens(6, 8), [
    1,
    'ellipsis-left',
    4,
    5,
    6,
    7,
    8,
  ]);
});

test('parseJumpPage validates and clamps numeric inputs', () => {
  assert.equal(parseJumpPage('3', 8), 3);
  assert.equal(parseJumpPage('0', 8), 1);
  assert.equal(parseJumpPage('99', 8), 8);
  assert.equal(parseJumpPage('abc', 8), null);
});

test('createInitialMembers builds 14 rows matching reference order', () => {
  const members = createInitialMembers();
  assert.equal(members.length, 14);
  assert.equal(members[0].id, 'M-0000000187');
  assert.equal(members[0].name, 'hoon dav');
  assert.equal(members[1].name, '卓代丰');
  assert.equal(members[9].id, 'M-0000000039');
  assert.equal(members[9].groupName.zh, '普通会员');
});

test('filterMembers filters by member name and phone', () => {
  const members = createInitialMembers();
  const byName = filterMembers(members, { name: '卓代丰', phone: '' });
  assert.equal(byName.length, 1);
  assert.equal(byName[0].id, 'M-0000000186');

  const byPhone = filterMembers(members, { name: '', phone: '15822715209' });
  assert.equal(byPhone.length, 2);

  const combined = filterMembers(members, { name: '集团', phone: '15822715209' });
  assert.equal(combined.length, 1);
  assert.equal(combined[0].id, 'M-0000000053');
});

test('buildMemberDetailProfile produces exact reference figures for M-0000000186 and deterministic data for others', () => {
  const members = createInitialMembers();
  const zhuo = members.find((m) => m.id === 'M-0000000186');
  assert.ok(zhuo);
  const zhuoProfile = buildMemberDetailProfile(zhuo);
  assert.equal(zhuoProfile.balance, '1059.10');
  assert.equal(zhuoProfile.points, 251);
  assert.equal(zhuoProfile.couponCount, 88);
  assert.equal(zhuoProfile.personalCard.cardNo, 'VIP0000000060');
  assert.equal(zhuoProfile.enterpriseCards.length, 2);
  assert.equal(zhuoProfile.coupons[0].holdId, '1095');
  assert.equal(formatPhoneDisplay(zhuo.phone), '16602330054');

  const otherProfile = buildMemberDetailProfile(members[0]);
  assert.equal(otherProfile.enterpriseCards.length, 2);
  assert.notEqual(otherProfile.balance, '1059.10');
});

test('filterMemberCoupons filters by coupon status and supports empty states', () => {
  const members = createInitialMembers();
  const zhuo = members.find((m) => m.id === 'M-0000000186');
  assert.ok(zhuo);
  const profile = buildMemberDetailProfile(zhuo);

  assert.equal(filterMemberCoupons(profile.coupons, 'all').length, 6);
  assert.equal(filterMemberCoupons(profile.coupons, 'normal').length, 5);
  const used = filterMemberCoupons(profile.coupons, 'used');
  assert.equal(used.length, 1);
  assert.equal(used[0].holdId, '1090');
  assert.equal(filterMemberCoupons(profile.coupons, 'expired').length, 0);
});

test('createInitialSingleItems builds 32 rows matching 单品管理 reference order', () => {
  const items = createInitialSingleItems();
  assert.equal(items.length, 32);
  assert.equal(items[0].id, 1333);
  assert.equal(items[0].sku, 'PN00001011');
  assert.equal(items[0].name.zh, '18号生效商品');
  assert.equal(items[5].id, 986);
  assert.equal(items[5].name.zh, '云吞');
  assert.equal(items[5].isOnShelf, false);
  assert.equal(items[9].id, 964);
  assert.equal(items[9].version, 12);
});

test('filterSingleItems filters by keyword, single-spec, tag, and shelf status', () => {
  const items = createInitialSingleItems();

  const byKeyword = filterSingleItems(
    items,
    { ...createEmptySingleItemFilter(), keyword: '云吞' },
    'zh'
  );
  assert.equal(byKeyword.length, 1);
  assert.equal(byKeyword[0].id, 986);

  const nonSingleSpec = filterSingleItems(
    items,
    { ...createEmptySingleItemFilter(), isSingleSpec: 'no' },
    'zh'
  );
  assert.ok(nonSingleSpec.every((i) => !i.isSingleSpec));
  assert.ok(nonSingleSpec.some((i) => i.sku === 'PN00000782'));

  const offShelf = filterSingleItems(
    items,
    { ...createEmptySingleItemFilter(), isOnShelf: 'off' },
    'zh'
  );
  assert.ok(offShelf.every((i) => !i.isOnShelf));
  assert.ok(offShelf.some((i) => i.id === 986));
});
