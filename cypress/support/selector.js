export const selector = {
  navbar: '//button[@aria-haspopup="dialog"]//*[name()="svg"]',
  store: "/html/body/div[3]/nav/ul/li[1]/a",
  collection: "/html/body/div[3]/nav/ul/li[2]/a",
  Women:
    '//a[@class="px-4 py-2 font-medium text-gray-700 hover:text-gray-900"][normalize-space()="Women"]',
  men: "/html/body/div[3]/nav/ul/li[3]/a",
  navbarcut: "/html/body/div[3]/div/h2/svg",
  search: "/html/body/header/nav/ul[2]/li[1]/div/button/span",
  searchinput: "/html/body/header/nav/ul[2]/li[1]/div/div[2]/div[1]/input",
  Account: "/html/body/header/nav/ul[2]/li[2]/a/span",
  singup: "/html/body/div[3]/div/div[2]/div[2]/p/button",
  Regfullname: "/html/body/div[3]/div/div[2]/div[2]/div/form/div/div[1]/input",
  Regemail: "/html/body/div[3]/div/div[2]/div[2]/div/form/div/div[2]/input",
  Regpassword:
    "/html/body/div[3]/div/div[2]/div[2]/div/form/div/div[3]/div/input",
  Regconfirmpassword:
    "/html/body/div[3]/div/div[2]/div[2]/div/form/div/div[4]/div/input",
  Regphonenumber:
    "/html/body/div[3]/div/div[2]/div[2]/div/form/div/div[5]/div/div/input",
  Singupbutton: "/html/body/div[3]/div/div[2]/div[2]/div/form/button",
  Username: "/html/body/div[3]/div/div[2]/div[2]/div/form/div[1]/div[1]/input",
  Userpassword:
    "/html/body/div[3]/div/div[2]/div[2]/div/form/div[1]/div[2]/div/input",
  Loginbutton: "/html/body/div[3]/div/div[2]/div[2]/div/form/button",
  Wafflesearch:
    "/html/body/header/nav/ul[2]/li[1]/div/div[2]/div[2]/div/a/div/div[2]/div/div/h3",
  wafflesize: "/html/body/div[2]/main/div/div[2]/div/div/div[2]/div/button[1]",
  wafflecolor: "/html/body/div[2]/main/div/div[2]/div/div/div[3]/div/button[1]",
  Addtobag: "/html/body/div[2]/main/div/div[2]/div/div/div[4]/button[2]",
  continueshopping:
    "/html/body/header/nav/ul[2]/li[3]/div/div[2]/div/div[2]/div[2]/button",
  Womensection: "/html/body/div[2]/main/section[2]/div/div[1]/div[2]/button[1]",
  Bag: "/html/body/header/nav/ul[2]/li[3]/div/button/span",
  addquantity:
    '//button[@class="border p-1 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"]//*[name()="svg"]',
  decreasequantity:
    '//button[@class="border p-1 hover:bg-gray-100"]//*[name()="svg"]',
  removefrombag:
    "/html/body/header/nav/ul[2]/li[3]/div/div[2]/div/div[1]/div[2]/div[1]/div/div/button",
  bagcut:
    '//div[@class="mb-4 flex w-full items-center justify-between"]//*[name()="svg"]',
  checkout: "/html/body/header/nav/ul[2]/li[3]/div/div[2]/div/div[2]/div[2]/a",
  GuestFullname:
    "/html/body/div[2]/div/div[2]/div[1]/form/section[1]/div[1]/input",
  GuestPhonenumber:
    "//html/body/div[2]/div/div[2]/div[1]/form/section[1]/div[2]/div[1]/div/div/input",
  GuestEmail:
    "/html/body/div[2]/div/div[2]/div[1]/form/section[1]/div[3]/input",
  AddDeliveryAddressGuest:
    "html/body/div[2]/div/div[2]/div[1]/form/section[1]/button",
  GuestProvince: "/html/body/div[3]/form/div[1]/button/span",
  GuestCity: "/html/body/div[3]/form/div[2]/button",
  GuestArea: "/html/body/div[3]/form/div[3]/button",
  GuestAddress: "//html/body/div[3]/form/div[4]/input",
  GuestAddsubmitbutton: "/html/body/div[3]/form/div[6]/button[2]",
  PaymentCahonDelivery:
    "/html/body/div[2]/div/div[2]/div[1]/form/section[3]/div/label[1]/input",
  Confirmorder: "/html/body/div[2]/div/div[2]/div[2]/div/div[3]/button[1]",
  AddtoBag1:
    '//a[@href="/store/GATYXE"]//div[@data-card="product"]//div//div//button[@data-slot="button"][normalize-space()="Add to Bag"]',
  Twinshort: "/html/body/div[2]/div/div[3]/a[1]/div/div[1]/img",
  color: "/html/body/div[2]/main/div/div[2]/div/div/div[2]/div/button[1]",
  Size: "/html/body/div[2]/main/div/div[2]/div/div/div[3]/div/button[1]",
  cutaftercheckout: "/html/body/div[4]/button",
  Continueshoppingaftercheckout:
    "/html/body/div[2]/div/div[2]/div[2]/div/div[3]/button[2]",
  Yourreview: "/html/body/div[2]/main/div[2]/div[1]/div/a[2]/h3",
  YourFavorite: "/html/body/div[2]/main/div[2]/div[1]/div/a[3]/h3",
  YourPurchasedHistory: "/html/body/div[2]/main/div[2]/div[1]/div/a[4]/h3",
  Historycancelorder:
    "/html/body/div[2]/main/div[2]/div[2]/div/div[2]/div[1]/div[3]/div[1]/button",
  Yescancelorder: "/html/body/div[4]/div[2]/button[2]",
  Trackyourorder: "/html/body/div[2]/main/div[2]/div[1]/div/a[5]/h3",
  Refundhistory: "/html/body/div[2]/main/div[2]/div[1]/div/a[6]/h3",
  Oldpassword:
    "/html/body/div[2]/main/div[2]/div[2]/div/div[2]/div[2]/form/div[1]/div[1]/div/input",
  Newpassword:
    "/html/body/div[2]/main/div[2]/div[2]/div/div[2]/div[2]/form/div[1]/div[2]/div/input",
  Confirmpassword:
    "/html/body/div[2]/main/div[2]/div[2]/div/div[2]/div[2]/form/div[1]/div[3]/div/input",
  Updatepassword:
    "/html/body/div[2]/main/div[2]/div[2]/div/div[2]/div[2]/form/div[2]/button",
  AccountDeliveryaddress:
    "/html/body/div[2]/main/div[2]/div[2]/div/div[3]/div/button",
  AccountProvince:
    "/html/body/div[2]/main/div[2]/div[2]/div/div[3]/div/div[2]/form/div[1]/div[1]/button",
  AccountCity:
    "/html/body/div[2]/main/div[2]/div[2]/div/div[3]/div/div[2]/form/div[1]/div[2]/button",
  AccountArea:
    "/html/body/div[2]/main/div[2]/div[2]/div/div[3]/div/div[2]/form/div[1]/div[3]/button",
  AccountAddress:
    "/html/body/div[2]/main/div[2]/div[2]/div/div[3]/div/div[2]/form/div[1]/div[4]/input",
  AccountAddsubmitbutton:
    "/html/body/div[2]/main/div[2]/div[2]/div/div[3]/div/div[2]/form/div[2]/button[1]",
  FooterEmail: "/html/body/footer/div[1]/input",
  Footersubmitbutton: "/html/body/footer/div[1]/button",
  Footermenscollection: "/html/body/footer/div[2]/nav/ul/li[1]/a",
  Upcomingcollection: "/html/body/footer/div[2]/nav/ul/li[2]/a",
  NewArrivals: "/html/body/footer/div[2]/nav/ul/li[3]/a",
  Joincommunity: "/html/body/footer/div[4]/ul/li[1]/a",
  CommunityEmail: "/html/body/div[2]/main/section/div[2]/div/input",
  Subscribebutton: "/html/body/div[2]/main/section/div[2]/div/button",
  Adddeliveryaddress:
    "/html/body/div[2]/main/div[2]/div[2]/div/div[3]/div/button",
    logoutbutton: "/html/body/div[4]/nav/div/button",
};
