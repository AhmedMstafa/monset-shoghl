export enum Directions {
  RTL = 'rtl',
  LTR = 'ltr',
}

export enum Languages {
  ENGLISH = 'en',
  ARABIC = 'ar',
}

export enum Routs {
  ROOT = '/',
  ADVERTISEMENTS = '/ads',
  REQUESTS = '/orders',
  WORKERS = 'workers',
  PROJECTS = 'projects',
  CONTACT_US = 'contact-us',
  BECOME_PARTNER = 'become-partner',
  LOGIN = 'login',
  REGISTER = 'register',
  REQUEST_A_QUOTE = 'request-a-quote',
  NOTIFICATIONS = 'notifications',
  MESSAGES = 'messages',
  FAQ = 'faq',
  GUARANTEE = 'guarantee',
  HELP = 'help',
  TERMS = 'terms-of-use',
  PARTNERS = 'partners',
  ARTICLES = 'articles',
  CATEGORIES = 'categories',
  ADD_POST = 'ad',
  ADD_REQUEST = 'order',
  PROFILE = 'profile',
  DASHBOARD = 'dashboard',
  EDIT = 'edit',
  LOGOUT = '/api/auth/signout',
  CUSTOMER_DASHBOARD = '/customer-dashboard',
  WORKER_DASHBOARD = '/worker-dashboard',
}

export enum Pages {
  LOGIN = 'signin',
  Register = 'signup',
  FORGOT_PASSWORD = 'forgot-password',
  CATEGORIES = 'categories',
  MENU_ITEMS = 'menu-items',
  USERS = 'users',
  ORDERS = 'orders',
  NEW = 'new',
  EDIT = 'edit',
}

export enum InputTypes {
  TEXT = 'text',
  EMAIL = 'email',
  PASSWORD = 'password',
  NUMBER = 'number',
  DATE = 'date',
  TIME = 'time',
  DATE_TIME_LOCAL = 'datetime-local',
  CHECKBOX = 'checkbox',
  RADIO = 'radio',
  SELECT = 'select',
  TEXTAREA = 'textarea',
  FILE = 'file',
  IMAGE = 'image',
  COLOR = 'color',
  RANGE = 'range',
  TEL = 'tel',
  URL = 'url',
  SEARCH = 'search',
  MONTH = 'month',
  WEEK = 'week',
  HIDDEN = 'hidden',
  MULTI_SELECT = 'multi select',
}

export enum Navigate {
  NEXT = 'next',
  PREV = 'prev',
}

export enum Responses {
  SUCCESS = 'success',
  ERROR = 'error',
  WARNING = 'warning',
  INFO = 'info',
}

export enum SortOrder {
  ASC = 'asc',
  DESC = 'desc',
}

export enum SortBy {
  CREATED_AT = 'createdAt',
  UPDATED_AT = 'updatedAt',
  NAME = 'name',
  EMAIL = 'email',
  PHONE = 'phone',
  STATUS = 'status',
  START_DATE = 'startDate',
  END_DATE = 'endDate',
}

export enum AuthMessages {
  LOGIN_SUCCESS = 'Login successfully',
  LOGOUT_SUCCESS = 'Logout successfully',
  REGISTER_SUCCESS = 'Register successfully',
  FORGET_PASSWORD_SUCCESS = 'Forget password successfully',
  RESET_PASSWORD_SUCCESS = 'Reset password successfully',
}

export enum Methods {
  GET = 'GET',
  POST = 'POST',
  PUT = 'PUT',
  PATCH = 'PATCH',
  DELETE = 'DELETE',
}

export enum Environments {
  PROD = 'production',
  DEV = 'development',
}

export enum UserRole {
  USER = 'USER',
  ADMIN = 'ADMIN',
}

export enum RegistrationStep {
  PHONE = 'phone',
  OTP = 'otp',
  ACCOUNT_TYPE = 'account-type',
  IDENTITY = 'identity',

  WORKER_DETAILS = 'worker-details',
  WORKER_BIO = 'worker-bio',
  PERSONAL_INFO = 'personal-info',

  COMPANY_DETAILS = 'company-details',
  COMPANY_BIO = 'company-bio',
  COMPANY_INFO = 'company-info',

  DETAILS = 'details',

  SKILLS = 'skills',
  LOCATION = 'location',
}

export enum AccountType {
  CUSTOMER = 'CUSTOMER',
  WORKER = 'WORKER',
}

export enum EntityType {
  INDIVIDUAL = 'INDIVIDUAL',
  COMPANY = 'COMPANY',
}
