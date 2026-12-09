

const statuses = {
  auth: true,
  billing: true,
  shipping: false
};


const isAllServicesTrue = Object.values(statuses).every((isOkay) => isOkay === true);

const arrayStrings = Object.entries(statuses).map(([service, bul_value]) => `${service}: ${bul_value}`);