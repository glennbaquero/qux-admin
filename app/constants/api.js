const quxAdminApi =
  process.env.NODE_ENV === 'production'
    ? 'https://api.qux.tv/web'
    : 'https://staging.api.quxtech.com/admin';

const category = `${quxAdminApi}/category`;
const adminManagement = `${quxAdminApi}/user`;
const subCategory = `${quxAdminApi}/subcategory`;
const rating = `${quxAdminApi}/rating`;
const accessRights = `${quxAdminApi}/access-right`;
const user = `${quxAdminApi}/users`;
const application = `${quxAdminApi}/application`;
const portal = `${quxAdminApi}/portal`;

export const adminAuthLogin = `${quxAdminApi}/login`;
// category management
export const categoryCreate = `${category}/create`;
export const categoryUpdate = id => `${category}/${id}/update`;
export const categoryGetOne = id => `${category}/${id}`;
// admin management
export const userCreate = `${adminManagement}/create`;
// sub category
export const subCategoryCreate = `${subCategory}/create`;
export const subcategoryGetOne = id => `${subCategory}/${id}`;
export const subcategoryUpdate = id => `${subCategory}/${id}/update`;
export const subcategoryList = `${subCategory}`;
// rating
export const ratingCreate = `${rating}/create`;
// access-right
export const accessRightList = `${accessRights}/list`;
// users
export const userBan = id => `${user}/${id}/ban`;
export const userUnban = id => `${user}/${id}/unban`;
export const userList = `${user}/list/active`;
export const userPatch = id => `${user}/${id}/update`;
export const userDelete = id => `${user}/${id}/destroy`;
export const showUsers = id => `${user}/${id}/show`;
export const userBannedList = `${user}/list/ban`;
export const userReportedList = `${user}/list/reported`;
export const applicationUpload = `${application}/app/qux/create`;
export const applicationUploadSkytubeApp = `${application}/app/skytube/create`;
export const applicationUploadUpdatedApp = `${application}/app/updater/create`;
// portal
export const portalBan = id => `${portal}/${id}/ban`;
export const portalUnban = id => `${portal}/${id}/unban`;
export const portalActiveList = `${portal}/list/active`;
export const portalBannedList = `${portal}/list/banned`;
