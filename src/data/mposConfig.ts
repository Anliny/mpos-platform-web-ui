import type { Locale } from '../types/auth';

export const DEMO_ACCOUNT = {
  account: 'admin',
  password: '123456',
  displayNameZh: '卓代丰',
  displayNameEn: 'Mpos Admin',
  displayNameTh: 'ผู้ดูแลระบบ Mpos',
};

export const THEME_TOKENS = {
  primary: '#169d71',
  primaryHover: '#33ab7f',
  primaryActive: '#0b7857',
  primaryBorderFocus: '#54b890',
  primaryTint: '#e9f6f0',
  primarySoft: '#d1ded7',
  primaryDarkText: '#03523d',
  bodyBg: '#f3f5f7',
  containerBg: '#ffffff',
  border: '#d9d9d9',
  borderSecondary: '#f0f0f0',
  tableHeaderBg: '#f7f9fa',
  tableDivider: '#edf0f2',
  error: '#ff4d4f',
  success: '#52c41a',
  warning: '#faad14',
} as const;

export const COPY: Record<
  Locale,
  {
    pageTitle: string;
    brandTitle: string;
    brandPlatformTitle: string;
    brandSubtitle: string;
    signInHeading: string;
    accountLabel: string;
    accountPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    showPassword: string;
    hidePassword: string;
    rememberAccount: string;
    loginButton: string;
    loggingIn: string;
    copyright: string;
    icpNumber: string;
    navHome: string;
    navOrders: string;
    navReports: string;
    signOut: string;
    welcomeTitle: string;
    welcomeDesc: string;
    summarySales: string;
    summaryOrders: string;
    summarySettlement: string;
    settlementStatusOk: string;
    recentTableTitle: string;
    colOrderId: string;
    colTime: string;
    colMethod: string;
    colStatus: string;
    colAmount: string;
    errors: {
      accountRequired: string;
      accountTooShort: string;
      passwordRequired: string;
      passwordTooShort: string;
      invalidCredentials: string;
    };
  }
> = {
  zh: {
    pageTitle: 'Mpos · 登录',
    brandTitle: 'Mpos',
    brandPlatformTitle: 'MingPos 智慧门店收银平台',
    brandSubtitle: 'MPOS Platform Web',
    signInHeading: '用户登录',
    accountLabel: '用户名',
    accountPlaceholder: '请输入用户名',
    passwordLabel: '登录密码',
    passwordPlaceholder: '请输入登录密码',
    showPassword: '显示密码',
    hidePassword: '隐藏密码',
    rememberAccount: '记住密码',
    loginButton: '确定登录',
    loggingIn: '正在登录…',
    copyright: 'Copyright © 2020 mininglamp 技术支持.',
    icpNumber: '沪ICP备20020505号-1',
    navHome: '工作台',
    navOrders: '订单流水',
    navReports: '营收报表',
    signOut: '退出登录',
    welcomeTitle: '已登录 Mpos 平台',
    welcomeDesc: '当前会话已通过身份校验，您可在此查看今日经营概览或切换模块。',
    summarySales: '今日营业额',
    summaryOrders: '有效订单数',
    summarySettlement: '结算状态',
    settlementStatusOk: '对账正常',
    recentTableTitle: '近期门店流水',
    colOrderId: '订单号',
    colTime: '时间',
    colMethod: '支付方式',
    colStatus: '状态',
    colAmount: '金额',
    errors: {
      accountRequired: '请输入账号',
      accountTooShort: '账号长度不能少于 2 个字符',
      passwordRequired: '请输入密码',
      passwordTooShort: '密码长度不能少于 6 位',
      invalidCredentials: '账号或密码不正确，请检查后重试',
    },
  },
  en: {
    pageTitle: 'Mpos · Sign In',
    brandTitle: 'Mpos',
    brandPlatformTitle: 'MingPos Smart Store POS',
    brandSubtitle: 'MPOS Platform Web',
    signInHeading: 'Sign in',
    accountLabel: 'Account',
    accountPlaceholder: 'Enter your username',
    passwordLabel: 'Password',
    passwordPlaceholder: 'Enter your password',
    showPassword: 'Show password',
    hidePassword: 'Hide password',
    rememberAccount: 'Remember password',
    loginButton: 'Sign in',
    loggingIn: 'Signing in…',
    copyright: 'Copyright © 2020 mininglamp 技术支持.',
    icpNumber: '沪ICP备20020505号-1',
    navHome: 'Overview',
    navOrders: 'Orders',
    navReports: 'Reports',
    signOut: 'Sign out',
    welcomeTitle: 'Signed in to Mpos',
    welcomeDesc: 'Your session is active. Review daily settlement summaries or switch workspace views below.',
    summarySales: 'Today Sales',
    summaryOrders: 'Settled Orders',
    summarySettlement: 'Settlement',
    settlementStatusOk: 'Balanced',
    recentTableTitle: 'Recent Store Ledger',
    colOrderId: 'Order ID',
    colTime: 'Time',
    colMethod: 'Method',
    colStatus: 'Status',
    colAmount: 'Amount',
    errors: {
      accountRequired: 'Please enter your account',
      accountTooShort: 'Account must be at least 2 characters',
      passwordRequired: 'Please enter your password',
      passwordTooShort: 'Password must be at least 6 characters',
      invalidCredentials: 'Incorrect account or password',
    },
  },
  th: {
    pageTitle: 'Mpos · เข้าสู่ระบบ',
    brandTitle: 'Mpos',
    brandPlatformTitle: 'MingPos แพลตฟอร์ม POS อัจฉริยะ',
    brandSubtitle: 'MPOS Platform Web',
    signInHeading: 'เข้าสู่ระบบ',
    accountLabel: 'ชื่อผู้ใช้',
    accountPlaceholder: 'กรุณากรอกชื่อผู้ใช้',
    passwordLabel: 'รหัสผ่าน',
    passwordPlaceholder: 'กรุณากรอกรหัสผ่าน',
    showPassword: 'แสดงรหัสผ่าน',
    hidePassword: 'ซ่อนรหัสผ่าน',
    rememberAccount: 'จดจำรหัสผ่าน',
    loginButton: 'เข้าสู่ระบบ',
    loggingIn: 'กำลังเข้าสู่ระบบ…',
    copyright: 'Copyright © 2020 mininglamp 技术支持.',
    icpNumber: '沪ICP备20020505号-1',
    navHome: 'หน้าหลัก',
    navOrders: 'รายการสั่งซื้อ',
    navReports: 'รายงานยอดขาย',
    signOut: 'ออกจากระบบ',
    welcomeTitle: 'เข้าสู่ระบบ Mpos แล้ว',
    welcomeDesc: 'เซสชันของคุณได้รับการยืนยันแล้ว สามารถตรวจสอบยอดขายวันนี้หรือสลับโมดูลได้ด้านล่าง',
    summarySales: 'ยอดขายวันนี้',
    summaryOrders: 'จำนวนออเดอร์',
    summarySettlement: 'สถานะการชำระบัญชี',
    settlementStatusOk: 'ยอดตรงกันปกติ',
    recentTableTitle: 'รายการเดินบัญชีล่าสุด',
    colOrderId: 'รหัสคำสั่งซื้อ',
    colTime: 'เวลา',
    colMethod: 'วิธีชำระเงิน',
    colStatus: 'สถานะ',
    colAmount: 'จำนวนเงิน',
    errors: {
      accountRequired: 'กรุณากรอกชื่อผู้ใช้',
      accountTooShort: 'ชื่อผู้ใช้ต้องมีอย่างน้อย 2 ตัวอักษร',
      passwordRequired: 'กรุณากรอกรหัสผ่าน',
      passwordTooShort: 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร',
      invalidCredentials: 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง กรุณาลองอีกครั้ง',
    },
  },
};
