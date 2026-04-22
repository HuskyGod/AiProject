// # 1002 jwt-token过期，需要重新登录
// # 1003 直接弹出提示文字，toast类的提示
// # 1004 显示model提示框
// # 2001 跳到支付页面
// # 3001 跳到play商店进行版本升级
// # 4000 跳到账户异常页面

/** 展示文案  */
export const SHOW_ERROR_MESSAGE_CODE = 1003

/** 登录超时 */
export const LOGIN_TIMEOUT_CODE = 1002;

/** 展示弹框 */
export const SHOW_ERROR_MODAL_CODE = 1004;

/** 跳转到成为会员 */
export const LINK_VIP_CODE = 2001;

/** 同阿黄钻到谷歌商店升级APP */
export const LINK_GOOGLE_STORE_CODE = 3001;

/** 账户异常 */
export const ACCOUNT_EXCEPTION_CODE = 4000;

export const ERROR_LIST = [SHOW_ERROR_MESSAGE_CODE, LOGIN_TIMEOUT_CODE, SHOW_ERROR_MODAL_CODE, LINK_VIP_CODE, LINK_GOOGLE_STORE_CODE, ACCOUNT_EXCEPTION_CODE]