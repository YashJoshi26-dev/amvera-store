export const SITE = {
  name: "Amvera",
  legalName: "Amvera Nuts and Spices Private Limited",
  tagline: "Premium dry fruits, nuts and spices, delivered across India.",

  email: "", 
  phone: "", 
  whatsapp: "", 
  address: "", 
  fssai: "", 
  gstin: "",
  jurisdiction: "", 

  social: { facebook: "", instagram: "", youtube: "" },

  policiesUpdated: "9 December 2026",
  returnWindowHours: 48,
  dispatchDays: "1-2",
  deliveryDays: "5-7",
};

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;