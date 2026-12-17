import type { Locale } from '../types/auth';
import type { LocalizedText, MemberItem } from '../types/workspace';

export type MemberDetailTabKey =
  | 'basic'
  | 'benefit'
  | 'personal'
  | 'enterprise'
  | 'coupons';

export type CouponFilterKey = 'all' | 'normal' | 'used' | 'in-use' | 'expired';

export interface MemberCouponItem {
  holdId: string;
  badgeText: LocalizedText;
  typeTag: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  threshold: string;
  couponType: LocalizedText;
  benefitContent: LocalizedText;
  claimedAt: string;
  effectiveDate: string;
  expireDate: string;
  orderId: string;
  status: Exclude<CouponFilterKey, 'all'>;
}

export interface EnterpriseCardRecord {
  id: string;
  companyName: LocalizedText;
  cardName: LocalizedText;
  tierLabel: LocalizedText;
  employeeId: string;
  status: 'active' | 'inactive';
  balance: string;
  points: number;
  totalSpend: string;
  discountText: LocalizedText;
  monthlyQuota: string;
  expireDate: string;
  pointsRate: string;
  privilegeTitle: LocalizedText;
  privilegePeriod: string;
  privilegeType: LocalizedText;
  boundAt: string;
}

export interface MemberDetailProfile {
  balance: string;
  points: number;
  couponCount: number;
  gender: LocalizedText;
  birthday: string;
  tag: LocalizedText;
  description: string;
  source: LocalizedText;
  mainAccountStatus: LocalizedText;
  unionId: string;
  creator: string;
  createdAt: string;
  updater: string;
  updatedAt: string;
  benefitCard: {
    name: LocalizedText;
    id: string;
    packageName: LocalizedText;
    purchased: boolean;
    effectiveDate: string;
    expireDate: string;
    validityDays: LocalizedText;
    price: string;
  };
  personalCard: {
    name: LocalizedText;
    cardNo: string;
    tierName: LocalizedText;
    storedBalance: string;
    points: number;
    totalSpend: string;
    discountText: LocalizedText;
    pointsRate: string;
    status: 'active' | 'inactive';
  };
  enterpriseCards: EnterpriseCardRecord[];
  coupons: MemberCouponItem[];
}

export const MEMBER_DETAIL_COPY = {
  zh: {
    modalTitle: '会员详情',
    unnamedMember: '未命名会员',
    phonePrefix: '手机号',
    copy: '复制',
    copied: '已复制',
    close: '关闭',
    kpiBalance: '余额（元）',
    kpiPoints: '可用积分',
    kpiCoupons: '优惠券',
    tabs: {
      basic: '基本信息',
      benefit: '权益卡',
      personal: '个人会员卡',
      enterprise: '企业会员卡',
      coupons: '优惠券',
    },
    basic: {
      coreProfile: '个人核心档案',
      regSource: '注册来源',
      name: '会员名称',
      gender: '性别',
      memberId: '会员ID',
      birthday: '生日',
      phone: '手机号',
      memberTag: '会员标签',
      email: '邮箱',
      description: '描述',
      memberInfo: '会员信息',
      groupName: '会员分组名称',
      status: '状态',
      validity: '有效期',
      tenantLink: '商户租户关联',
      tenant: '租户',
      mainAccountStatus: '主账户状态',
      unionId: 'UnionID',
      opLog: '操作记录',
      creator: '创建人',
      createdAt: '创建时间',
      updater: '更新人',
      updatedAt: '更新时间',
    },
    benefit: {
      sectionTitle: '权益卡配置与参数',
      cardBadge: '权益卡',
      cardName: '权益卡名称',
      cardId: '权益卡ID',
      packageName: '套餐名称',
      purchasedLabel: '是否已购买权益卡',
      purchasedYes: '已开通',
      purchasedNo: '未购买',
      activateForCustomer: '代客开通',
      activatedTip: '已代客开通',
      effectiveDate: '生效日期',
      expireDate: '失效日期',
      validity: '权益卡有效期',
      price: '权益卡价格（元）',
    },
    personal: {
      sectionTitle: '个人储值会员卡属性',
      cardSubtitle: '个人储值特约卡',
      cardName: '卡面名称',
      storedBalance: '储值余额（元）',
      points: '积分',
      totalSpend: '累计消费总额（元）',
      tierProgress: '等级成长进度',
      viewUsageLogs: '查看使用记录',
      viewBalanceLogs: '查看余额记录',
      viewPointsLogs: '查看积分记录',
      availableBalance: '可用余额（元）',
      cardNoLabel: '会员卡号（点击复制）',
      memberStatus: '会员状态',
      payDiscount: '支付折扣',
      pointsRate: '积分倍率',
      noExclusiveBadge: '暂无专属权益',
      privilegesTitle: '专属特权与成长权益清单',
      privilegesCountSuffix: '项专属权益',
      privilegesCountPrefix: '共',
      noPrivilegesDesc: '暂无专属权益',
      cardCodeLink: '卡码关联展示',
      refreshCard: '刷新卡面',
      changeTier: '变更等级',
      refreshedTip: '卡面状态已刷新',
    },
    enterprise: {
      listTitle: '已绑定企业客户卡列表',
      boundCountPrefix: '共',
      boundCountSuffix: '张企业协议卡',
      bindBtn: '绑定企业卡',
      currentPreview: '当前预览',
      employeeId: '员工ID',
      balance: '余额（元）',
      points: '积分',
      totalSpend: '累计消费总额（元）',
      discount: '协议折扣',
      monthlyQuota: '月度额度（元）',
      expireDate: '有效期至',
      privilegesTitle: '协议专属特权',
      boundAt: '绑定时间',
      cardSubtitlePrefix: '企业签约商务定制',
      statusActive: '生效',
      statusInactive: '未生效',
    },
    coupons: {
      filters: {
        all: '全部',
        normal: '正常',
        used: '已使用',
        'in-use': '使用中',
        expired: '已过期',
      },
      thresholdLabel: '使用门槛（元）：',
      holdId: '持券ID',
      couponType: '券类型',
      benefitContent: '优惠内容',
      claimedAt: '领取时间',
      effectiveDate: '生效日期',
      expireDate: '失效日期',
      orderId: '关联订单ID',
      empty: '该状态下暂无优惠券',
    },
    recordsTipPrefix: '最近记录：',
    recordsSample: '门店POS消费抵扣 / 积分同步正常',
  },
  en: {
    modalTitle: 'Member Details',
    unnamedMember: 'Unnamed Member',
    phonePrefix: 'Phone',
    copy: 'Copy',
    copied: 'Copied',
    close: 'Close',
    kpiBalance: 'Balance (CNY)',
    kpiPoints: 'Available Points',
    kpiCoupons: 'Coupons',
    tabs: {
      basic: 'Basic Info',
      benefit: 'Benefit Card',
      personal: 'Personal Card',
      enterprise: 'Enterprise Card',
      coupons: 'Coupons',
    },
    basic: {
      coreProfile: 'Core Profile',
      regSource: 'Source',
      name: 'Member Name',
      gender: 'Gender',
      memberId: 'Member ID',
      birthday: 'Birthday',
      phone: 'Phone',
      memberTag: 'Member Tag',
      email: 'Email',
      description: 'Notes',
      memberInfo: 'Membership Info',
      groupName: 'Member Group',
      status: 'Status',
      validity: 'Validity',
      tenantLink: 'Tenant Association',
      tenant: 'Tenant',
      mainAccountStatus: 'Account Status',
      unionId: 'UnionID',
      opLog: 'Audit Log',
      creator: 'Created By',
      createdAt: 'Created At',
      updater: 'Updated By',
      updatedAt: 'Updated At',
    },
    benefit: {
      sectionTitle: 'Benefit Card Configuration',
      cardBadge: 'Benefit Card',
      cardName: 'Card Name',
      cardId: 'Card ID',
      packageName: 'Package',
      purchasedLabel: 'Purchase Status',
      purchasedYes: 'Active',
      purchasedNo: 'Not Purchased',
      activateForCustomer: 'Activate Now',
      activatedTip: 'Activated',
      effectiveDate: 'Effective Date',
      expireDate: 'Expiry Date',
      validity: 'Duration',
      price: 'Price (CNY)',
    },
    personal: {
      sectionTitle: 'Personal Stored-Value Card',
      cardSubtitle: 'Personal Stored-Value Card',
      cardName: 'Card Name',
      storedBalance: 'Stored Balance (CNY)',
      points: 'Points',
      totalSpend: 'Total Spend (CNY)',
      tierProgress: 'Tier Progress',
      viewUsageLogs: 'Usage Logs',
      viewBalanceLogs: 'Balance Logs',
      viewPointsLogs: 'Points Logs',
      availableBalance: 'Available Balance (CNY)',
      cardNoLabel: 'Card No. (Click to copy)',
      memberStatus: 'Status',
      payDiscount: 'Discount',
      pointsRate: 'Points Rate',
      noExclusiveBadge: 'No exclusive perks',
      privilegesTitle: 'Exclusive Perks & Growth Benefits',
      privilegesCountPrefix: 'Total ',
      privilegesCountSuffix: ' perks',
      noPrivilegesDesc: 'No exclusive perks configured',
      cardCodeLink: 'Card Code Link',
      refreshCard: 'Refresh Card',
      changeTier: 'Change Tier',
      refreshedTip: 'Card view refreshed',
    },
    enterprise: {
      listTitle: 'Bound Enterprise Cards',
      boundCountPrefix: '',
      boundCountSuffix: ' enterprise cards',
      bindBtn: 'Bind Card',
      currentPreview: 'Previewing',
      employeeId: 'Employee ID',
      balance: 'Balance (CNY)',
      points: 'Points',
      totalSpend: 'Total Spend (CNY)',
      discount: 'Agreement Discount',
      monthlyQuota: 'Monthly Quota (CNY)',
      expireDate: 'Valid Until',
      privilegesTitle: 'Agreement Privileges',
      boundAt: 'Bound At',
      cardSubtitlePrefix: 'Enterprise Contract',
      statusActive: 'Active',
      statusInactive: 'Inactive',
    },
    coupons: {
      filters: {
        all: 'All',
        normal: 'Valid',
        used: 'Used',
        'in-use': 'In Use',
        expired: 'Expired',
      },
      thresholdLabel: 'Min Spend (CNY): ',
      holdId: 'Hold ID',
      couponType: 'Type',
      benefitContent: 'Benefit',
      claimedAt: 'Claimed At',
      effectiveDate: 'Valid From',
      expireDate: 'Expires On',
      orderId: 'Order ID',
      empty: 'No coupons in this status',
    },
    recordsTipPrefix: 'Latest: ',
    recordsSample: 'POS redemption & points sync completed',
  },
  th: {
    modalTitle: 'รายละเอียดสมาชิก',
    unnamedMember: 'สมาชิกไม่มีชื่อ',
    phonePrefix: 'เบอร์โทร',
    copy: 'คัดลอก',
    copied: 'คัดลอกแล้ว',
    close: 'ปิด',
    kpiBalance: 'ยอดคงเหลือ (หยวน)',
    kpiPoints: 'คะแนนที่ใช้ได้',
    kpiCoupons: 'คูปอง',
    tabs: {
      basic: 'ข้อมูลพื้นฐาน',
      benefit: 'บัตรสิทธิพิเศษ',
      personal: 'บัตรสมาชิกบุคคล',
      enterprise: 'บัตรองค์กร',
      coupons: 'คูปอง',
    },
    basic: {
      coreProfile: 'ข้อมูลหลักสมาชิก',
      regSource: 'ช่องทางสมัคร',
      name: 'ชื่อสมาชิก',
      gender: 'เพศ',
      memberId: 'รหัสสมาชิก',
      birthday: 'วันเกิด',
      phone: 'เบอร์โทรศัพท์',
      memberTag: 'แท็กสมาชิก',
      email: 'อีเมล',
      description: 'หมายเหตุ',
      memberInfo: 'ข้อมูลสมาชิกภาพ',
      groupName: 'กลุ่มสมาชิก',
      status: 'สถานะ',
      validity: 'อายุการใช้งาน',
      tenantLink: 'ความเชื่อมโยงผู้เช่า',
      tenant: 'ผู้เช่า',
      mainAccountStatus: 'สถานะบัญชีหลัก',
      unionId: 'UnionID',
      opLog: 'ประวัติการใช้งาน',
      creator: 'สร้างโดย',
      createdAt: 'เวลาที่สร้าง',
      updater: 'อัปเดตโดย',
      updatedAt: 'เวลาที่อัปเดต',
    },
    benefit: {
      sectionTitle: 'พารามิเตอร์บัตรสิทธิพิเศษ',
      cardBadge: 'บัตรสิทธิพิเศษ',
      cardName: 'ชื่อบัตรสิทธิพิเศษ',
      cardId: 'รหัสบัตร',
      packageName: 'ชื่อแพ็กเกจ',
      purchasedLabel: 'สถานะการซื้อ',
      purchasedYes: 'เปิดใช้งานแล้ว',
      purchasedNo: 'ยังไม่ซื้อ',
      activateForCustomer: 'เปิดใช้งานแทนลูกค้า',
      activatedTip: 'เปิดใช้งานแล้ว',
      effectiveDate: 'วันที่มีผล',
      expireDate: 'วันหมดอายุ',
      validity: 'ระยะเวลา',
      price: 'ราคาบัตร (หยวน)',
    },
    personal: {
      sectionTitle: 'คุณสมบัติบัตรเติมเงินส่วนบุคคล',
      cardSubtitle: 'บัตรเติมเงินส่วนบุคคล',
      cardName: 'ชื่อหน้าบัตร',
      storedBalance: 'ยอดเงินในบัตร (หยวน)',
      points: 'คะแนน',
      totalSpend: 'ยอดใช้จ่ายสะสม (หยวน)',
      tierProgress: 'ความคืบหน้าระดับ',
      viewUsageLogs: 'ประวัติการใช้',
      viewBalanceLogs: 'ประวัติยอดเงิน',
      viewPointsLogs: 'ประวัติคะแนน',
      availableBalance: 'ยอดเงินที่ใช้ได้ (หยวน)',
      cardNoLabel: 'เลขบัตรสมาชิก (คลิกคัดลอก)',
      memberStatus: 'สถานะสมาชิก',
      payDiscount: 'ส่วนลด',
      pointsRate: 'ตัวคูณคะแนน',
      noExclusiveBadge: 'ไม่มีสิทธิพิเศษเฉพาะ',
      privilegesTitle: 'รายการสิทธิพิเศษและระดับสมาชิก',
      privilegesCountPrefix: 'ทั้งหมด ',
      privilegesCountSuffix: ' รายการ',
      noPrivilegesDesc: 'ยังไม่มีสิทธิพิเศษเฉพาะ',
      cardCodeLink: 'การเชื่อมโยงรหัสบัตร',
      refreshCard: 'รีเฟรชหน้าบัตร',
      changeTier: 'เปลี่ยนระดับ',
      refreshedTip: 'อัปเดตหน้าบัตรแล้ว',
    },
    enterprise: {
      listTitle: 'รายการบัตรองค์กรที่ผูกไว้',
      boundCountPrefix: 'ทั้งหมด ',
      boundCountSuffix: ' ใบ',
      bindBtn: 'ผูกบัตรองค์กร',
      currentPreview: 'กำลังดู',
      employeeId: 'รหัสพนักงาน',
      balance: 'ยอดคงเหลือ (หยวน)',
      points: 'คะแนน',
      totalSpend: 'ยอดใช้จ่ายสะสม (หยวน)',
      discount: 'ส่วนลดตามสัญญา',
      monthlyQuota: 'วงเงินรายเดือน (หยวน)',
      expireDate: 'ใช้ได้ถึง',
      privilegesTitle: 'สิทธิพิเศษตามสัญญา',
      boundAt: 'เวลาที่ผูก',
      cardSubtitlePrefix: 'บัตรองค์กร',
      statusActive: 'ใช้งานอยู่',
      statusInactive: 'ยังไม่เปิดใช้',
    },
    coupons: {
      filters: {
        all: 'ทั้งหมด',
        normal: 'ปกติ',
        used: 'ใช้แล้ว',
        'in-use': 'กำลังใช้',
        expired: 'หมดอายุ',
      },
      thresholdLabel: 'ขั้นต่ำ (หยวน): ',
      holdId: 'รหัสคูปอง',
      couponType: 'ประเภท',
      benefitContent: 'สิทธิประโยชน์',
      claimedAt: 'เวลารับ',
      effectiveDate: 'วันที่มีผล',
      expireDate: 'วันหมดอายุ',
      orderId: 'รหัสคำสั่งซื้อ',
      empty: 'ไม่มีคูปองในสถานะนี้',
    },
    recordsTipPrefix: 'ล่าสุด: ',
    recordsSample: 'บันทึกการหักยอด POS และการซิงค์คะแนนปกติ',
  },
} as const;

export function buildMemberDetailProfile(member: MemberItem): MemberDetailProfile {
  const isZhuo = member.id === 'M-0000000186';
  const seed = member.index;

  const balance = isZhuo
    ? '1059.10'
    : ((seed * 137.5) % 1200 + 28).toFixed(2);
  const points = isZhuo ? 251 : ((seed * 47) % 360) + 18;
  const couponCount = isZhuo ? 88 : ((seed * 7) % 18) + 2;

  const coupons: MemberCouponItem[] = [
    {
      holdId: String(isZhuo ? 1095 : 1095 - seed * 3),
      badgeText: { zh: '兑换', en: 'Redeem', th: 'แลกสิทธิ์' },
      typeTag: { zh: '兑换券', en: 'Voucher', th: 'คูปองแลก' },
      title: {
        zh: 'LV-Macau-标准主题直营店/兑换券',
        en: 'LV-Macau Flagship Store / Voucher',
        th: 'LV-Macau Flagship / คูปองแลกสินค้า',
      },
      subtitle: { zh: '兑换券', en: 'Redemption Voucher', th: 'คูปองแลกสินค้า' },
      threshold: '0.00',
      couponType: { zh: '兑换券', en: 'Voucher', th: 'คูปองแลก' },
      benefitContent: { zh: '兑换券', en: 'Voucher', th: 'คูปองแลก' },
      claimedAt: '2026-11-17 16:04:19',
      effectiveDate: '2026-11-17',
      expireDate: '2026-12-17',
      orderId: '—',
      status: 'normal',
    },
    {
      holdId: String(isZhuo ? 1094 : 1094 - seed * 3),
      badgeText: { zh: '兑换', en: 'Redeem', th: 'แลกสิทธิ์' },
      typeTag: { zh: '兑换券', en: 'Voucher', th: 'คูปองแลก' },
      title: {
        zh: 'LV-Macau-标准主题直营店/兑换券',
        en: 'LV-Macau Flagship Store / Voucher',
        th: 'LV-Macau Flagship / คูปองแลกสินค้า',
      },
      subtitle: { zh: '兑换券', en: 'Redemption Voucher', th: 'คูปองแลกสินค้า' },
      threshold: '0.00',
      couponType: { zh: '兑换券', en: 'Voucher', th: 'คูปองแลก' },
      benefitContent: { zh: '兑换券', en: 'Voucher', th: 'คูปองแลก' },
      claimedAt: '2026-11-17 16:04:19',
      effectiveDate: '2026-11-17',
      expireDate: '2026-12-17',
      orderId: '—',
      status: 'normal',
    },
    {
      holdId: String(isZhuo ? 1093 : 1093 - seed * 3),
      badgeText: { zh: '兑换', en: 'Redeem', th: 'แลกสิทธิ์' },
      typeTag: { zh: '兑换券', en: 'Voucher', th: 'คูปองแลก' },
      title: {
        zh: 'LV-Macau-标准主题直营店/兑换券',
        en: 'LV-Macau Flagship Store / Voucher',
        th: 'LV-Macau Flagship / คูปองแลกสินค้า',
      },
      subtitle: { zh: '兑换券', en: 'Redemption Voucher', th: 'คูปองแลกสินค้า' },
      threshold: '0.00',
      couponType: { zh: '兑换券', en: 'Voucher', th: 'คูปองแลก' },
      benefitContent: { zh: '兑换券', en: 'Voucher', th: 'คูปองแลก' },
      claimedAt: '2026-11-17 16:04:19',
      effectiveDate: '2026-11-17',
      expireDate: '2026-12-17',
      orderId: '—',
      status: 'normal',
    },
    {
      holdId: String(isZhuo ? 1092 : 1092 - seed * 3),
      badgeText: { zh: '兑换', en: 'Redeem', th: 'แลกสิทธิ์' },
      typeTag: { zh: '兑换券', en: 'Voucher', th: 'คูปองแลก' },
      title: {
        zh: 'LV-Macau-标准主题直营店/兑换券',
        en: 'LV-Macau Flagship Store / Voucher',
        th: 'LV-Macau Flagship / คูปองแลกสินค้า',
      },
      subtitle: { zh: '兑换券', en: 'Redemption Voucher', th: 'คูปองแลกสินค้า' },
      threshold: '0.00',
      couponType: { zh: '兑换券', en: 'Voucher', th: 'คูปองแลก' },
      benefitContent: { zh: '兑换券', en: 'Voucher', th: 'คูปองแลก' },
      claimedAt: '2026-11-17 16:04:19',
      effectiveDate: '2026-11-17',
      expireDate: '2026-12-17',
      orderId: '—',
      status: 'normal',
    },
    {
      holdId: String(isZhuo ? 1091 : 1091 - seed * 3),
      badgeText: { zh: '兑换', en: 'Redeem', th: 'แลกสิทธิ์' },
      typeTag: { zh: '兑换券', en: 'Voucher', th: 'คูปองแลก' },
      title: {
        zh: 'LV-Macau-标准主题直营店/兑换券',
        en: 'LV-Macau Flagship Store / Voucher',
        th: 'LV-Macau Flagship / คูปองแลกสินค้า',
      },
      subtitle: { zh: '兑换券', en: 'Redemption Voucher', th: 'คูปองแลกสินค้า' },
      threshold: '0.00',
      couponType: { zh: '兑换券', en: 'Voucher', th: 'คูปองแลก' },
      benefitContent: { zh: '兑换券', en: 'Voucher', th: 'คูปองแลก' },
      claimedAt: '2026-11-17 16:04:19',
      effectiveDate: '2026-11-17',
      expireDate: '2026-12-17',
      orderId: '—',
      status: 'normal',
    },
    {
      holdId: String(isZhuo ? 1090 : 1090 - seed * 3),
      badgeText: { zh: '兑换', en: 'Redeem', th: 'แลกสิทธิ์' },
      typeTag: { zh: '兑换券', en: 'Voucher', th: 'คูปองแลก' },
      title: {
        zh: 'LV-Macau-标准主题直营店/兑换券',
        en: 'LV-Macau Flagship Store / Voucher',
        th: 'LV-Macau Flagship / คูปองแลกสินค้า',
      },
      subtitle: { zh: '兑换券', en: 'Redemption Voucher', th: 'คูปองแลกสินค้า' },
      threshold: '0.00',
      couponType: { zh: '兑换券', en: 'Voucher', th: 'คูปองแลก' },
      benefitContent: { zh: '兑换券', en: 'Voucher', th: 'คูปองแลก' },
      claimedAt: '2026-11-17 16:04:19',
      effectiveDate: '2026-11-17',
      expireDate: '2026-12-17',
      orderId: 'ORD-20261128-0412',
      status: 'used',
    },
  ];

  return {
    balance,
    points,
    couponCount,
    gender: { zh: '男', en: 'Male', th: 'ชาย' },
    birthday: '--',
    tag: { zh: '高频午餐客', en: 'Frequent Lunch', th: 'ลูกค้ามื้อกลางวันประจำ' },
    description: '--',
    source: {
      zh: '门店收银机扫码注册',
      en: 'POS QR Self-Registration',
      th: 'ลงทะเบียนผ่าน QR ที่เครื่อง POS',
    },
    mainAccountStatus: {
      zh: '正常授权 / 活跃中',
      en: 'Authorized / Active',
      th: 'ได้รับอนุญาต / ใช้งานอยู่',
    },
    unionId: `o8vR9j...${member.id.slice(-3)}K`,
    creator: 'UC00000004552',
    createdAt: `${member.effectiveDate} 15:56:41`,
    updater: 'UC00000004552',
    updatedAt: '2026-11-03 10:37:16',
    benefitCard: {
      name: { zh: '奇金卡', en: 'Qi Gold Card', th: 'บัตร Qi Gold' },
      id: 'BIP0000000006',
      packageName: { zh: '单日权益卡', en: '1-Day Benefit Pass', th: 'บัตรสิทธิพิเศษรายวัน' },
      purchased: false,
      effectiveDate: '2026-11-02',
      expireDate: '2026-11-03',
      validityDays: { zh: '1 日', en: '1 Day', th: '1 วัน' },
      price: '0.02',
    },
    personalCard: {
      name: { zh: '个人专享卡1', en: 'Personal Privilege Card 1', th: 'บัตรส่วนตัว 1' },
      cardNo: isZhuo ? 'VIP0000000060' : `VIP${member.id.slice(2)}`.slice(0, 13),
      tierName: { zh: '玫瑰红', en: 'Rose Crimson', th: 'โรสคริมสัน' },
      storedBalance: isZhuo ? '0.01' : ((seed * 25.4) % 300).toFixed(2),
      points: isZhuo ? 194 : points,
      totalSpend: isZhuo ? '336.08' : ((seed * 88.2) % 900 + 40).toFixed(2),
      discountText: { zh: '8折', en: '20% Off', th: 'ลด 20%' },
      pointsRate: '1×',
      status: member.status === 'active' ? 'active' : 'inactive',
    },
    enterpriseCards: [
      {
        id: 'EIP0000000035',
        companyName: { zh: '腾讯', en: 'Tencent', th: 'Tencent' },
        cardName: { zh: '腾讯科技会员卡', en: 'Tencent Tech Member Card', th: 'บัตรสมาชิก Tencent Tech' },
        tierLabel: { zh: '耀黑', en: 'Obsidian', th: 'ออบซิเดียน' },
        employeeId: '52',
        status: 'active',
        balance: '977.59',
        points: 35,
        totalSpend: '46.40',
        discountText: { zh: '5折', en: '50% Off', th: 'ลด 50%' },
        monthlyQuota: '--',
        expireDate: '2029-05-31',
        pointsRate: '1×',
        privilegeTitle: {
          zh: '个人会员紫钻黑等级权益',
          en: 'Violet-Obsidian VIP Tier Privilege',
          th: 'สิทธิพิเศษระดับ Violet-Obsidian',
        },
        privilegePeriod: '2026-10-27 ~ 2026-11-07',
        privilegeType: { zh: '活动权益', en: 'Campaign Perk', th: 'สิทธิ์แคมเปญ' },
        boundAt: '--',
      },
      {
        id: 'EIP0000000027',
        companyName: { zh: '明略科技企业会员卡', en: 'Mininglamp Enterprise', th: 'Mininglamp Enterprise' },
        cardName: { zh: '明略科技企业会员卡', en: 'Mininglamp Enterprise Card', th: 'บัตรองค์กร Mininglamp' },
        tierLabel: { zh: '耀黑', en: 'Obsidian', th: 'ออบซิเดียน' },
        employeeId: '45',
        status: 'inactive',
        balance: '81.50',
        points: 22,
        totalSpend: '37.00',
        discountText: { zh: '5折', en: '50% Off', th: 'ลด 50%' },
        monthlyQuota: '--',
        expireDate: '2026-11-28',
        pointsRate: '1×',
        privilegeTitle: {
          zh: '新用户开卡礼券',
          en: 'New Card Welcome Voucher',
          th: 'คูปองต้อนรับสมาชิกใหม่',
        },
        privilegePeriod: '2026-10-12 ~ 2026-10-31',
        privilegeType: { zh: '活动权益', en: 'Campaign Perk', th: 'สิทธิ์แคมเปญ' },
        boundAt: '--',
      },
    ],
    coupons,
  };
}

export function filterMemberCoupons(
  coupons: ReadonlyArray<MemberCouponItem>,
  filter: CouponFilterKey
): MemberCouponItem[] {
  if (filter === 'all') {
    return [...coupons];
  }
  return coupons.filter((item) => item.status === filter);
}

export function formatPhoneDisplay(phone: string): string {
  return phone.replace(/^\+86\s+/, '');
}

export function getMemberDetailTabOrder(): MemberDetailTabKey[] {
  return ['basic', 'benefit', 'personal', 'enterprise', 'coupons'];
}

export function getLocalizedCouponStatus(
  status: MemberCouponItem['status'],
  locale: Locale
): string {
  return MEMBER_DETAIL_COPY[locale].coupons.filters[status];
}
