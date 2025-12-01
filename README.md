# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

# React Bonus Tips (Cheat Sheet)

ဒီ README မှာ React project တွေ လုပ်ရာမှာ အလွယ်တကူ သုံးနိုင်တဲ့ VS Code shortcuts, Chrome DevTools usage, terminal commands နှင့် coding efficiency tips တွေကို ရှင်းပြထားပါတယ်။

---

## 🔎 VS Code Shortcuts

### **1. Ctrl + P — File Search**

React project ကြီးတွေမှာ file name ရိုက်ပြီး ပြီးမြန်မြန်ရှာချင်ရင် `Ctrl + P` ကိုသုံးပါ။

---

### **2. Ctrl + F — Search Inside File**

File အထဲက variable name, function name, word တို့ကို `Ctrl + F` နဲ့ ရှာနိုင်တယ်။
Arrow Up/Down နဲ့ next result, previous result တွေကို သွားကြည့်နိုင်ပါသည်။

---

### **3. Global Search (Left Sidebar Magnifying Glass)**

VS Code ရဲ့ ဘယ်ဘက် sidebar မှာ magnifying glass 🔍 icon ကိုနှိပ်ပြီး
project တစ်ခုလုံးအတွက် variable/function name တွေကို ရှာနိုင်တယ်။

---

### **4. Ctrl + Left Click — Go To Definition**

React component, function, variable တစ်ခုခု ဘယ်နေရာမှာ define လုပ်ထားသလဲ သိချင်ရင်
`Ctrl + Left Click` နဲ့ တိုက်ရိုက် သွားပြီး ကြည့်လို့ရတယ်။

---

## ⚡ Coding Faster with Snippets

`useState`, `useEffect` တို့ကို snippets နဲ့ မြန်မြန်ရေးနိုင်တယ်။

ဥပမာ:

- `usf` → useState full syntax
- `uef` → useEffect basic structure

Snippets package install လုပ်ထားရင် coding speed တိုးတတ်ပါတယ်။

---

## 🛠 Chrome DevTools Tips

### **1. Inspect → Console Tab**

Website မှာ error, warning တွေကို Console မှာ မြန်မြန်ကြည့်နိုင်တယ်।

### **2. Network Tab**

API call တွေ check လို့ရတယ် — request URL, response, headers, status code…စတာတွေ ကြည့်လို့ရတယ်။

---

## 📁 VS Code Useful Actions

### **Reveal in File Explorer**

VS Code ထဲက file ကို Windows/Mac folder ထဲမှာဖွင့်ချင်ရင်
file ကို right click → **Reveal in File Explorer** ကိုနှိပ်ပါ။

### **Open Recent**

မနေ့က သုံးခဲ့တဲ့ projects တွေကို `File → Open Recent` မှာ ပြန်လည်ဖွင့်နိုင်တယ်။

---

## 💻 Terminal Basic Commands

### **1. Folder List ရှာကြည့် — `ls`**

Current folder ထဲက file/folder list တွေကိုမြင်ချင်ရင် `ls` ကိုသုံးပါ။

### **2. Folder Navigate — `cd folderName`**

Folder တစ်ခုထဲကိုဝင်ချင်ရင်:

```
cd folderName
```

### **3. Back to Previous Folder — `cd ..`**

Folder တစ်ဆင့်နောက်ပြန်ထွက်ချင်ရင်:

```
cd ..
```

---

## 📝 Naming Conventions (Important)

React project တစ်ခုတည်‌ဆောက်ရာမှာ file name, variable name, API key, constant name တွေကို Standard Format နဲ့ပေးထားရင် project သန့်ရှင်းပြီး professional ဖြစ်သလို team project မှာလည်းအရမ်း အဆင်ပြေပါတယ်။

---

### **1. variable name → camelCase**

Variable တွေကို camelCase နဲ့ရေးပါ။

- Example: `firstName` , `lastName` , `fullName` , `userToken`

**အကြောင်းရင်း:** JavaScript community standard ဖြစ်ပြီး function/class အပြင် variable အများစု camelCase သုံးပါတယ်။

---

### **2. File name & Method name → PascalCase**

React component files, class files, method/function name တွေကို PascalCase သုံးပါတယ်။

- Files: `LoginPage.jsx` , `UserProfile.jsx` , `HomeScreen.jsx`
- Methods/Classes: `GetUserData()` , `FetchProfile()`

**အကြောင်းရင်း:** React component တွေက function/class တစ်ခုလိုဖြစ်လို့ PascalCase သုံးတာ convention ဖြစ်ပါတယ်။

---

### **3. API Keys & Constants → UPPER_SNAKE_CASE**

Env variables, config values, constant data တွေကို all caps နဲ့ underscore ဖြင့်ပေးပါ။

- `API_KEY`
- `BASE_URL`
- `APP_VERSION`
- `MAX_RETRY_COUNT`

**အကြောင်းရင်း:** JavaScript project တွေမှာ constant တွေကို UPPER_SNAKE_CASE နဲ့ရေးတာ widely accepted standard ဖြစ်တဲ့အတွက်ပါ။

---

## 📁 Recommended React Project Folder Structure

```
src/
 ├── assets/
 ├── components/
 ├── pages/
 ├── layouts/
 ├── hooks/
 ├── stores/
 ├── styles/
 ├── services/
 └── utils/
```

---

## 📦 Folder Descriptions

### **1. assets/**

Image, icons, fonts လို static files တွေသိမ်းရာနေရာပါ။

- Example: logo.png , banner.jpg

---

### **2. components/**

Project တစ်ခုလုံးမှာ ထပ်ခါထပ်ခါ သုံးမယ့် UI components တွေရေးမယ့်နေရာပါ။

- Button
- Input
- Navbar
- Card

**အကြောင်းအရာ:** Component ခွဲရေးတဲ့အကြောင်းရင်းက code ကို တစ်ခါရေးပြီး project အနှံ့သုံးနိုင်လိုလို့ပါ။

---

### **3. pages/**

Website/App ရဲ့ screen/page တွေရှိမယ့် folder ပါ။

- LoginPage.jsx
- SignupPage.jsx
- HomePage.jsx
- AboutPage.jsx

---

### **4. layouts/**

Template UI structure (header, sidebar, footer တို့ပါဝင်တဲ့ layout) တွေ ရေးမယ့်နေရာပါ။

- MainLayout.jsx
- AuthLayout.jsx

---

### **5. hooks/**

Custom React hooks တွေကိုရေးမယ့် folder ပါ။

- useFetch.js
- useLocalStorage.js
- useAuth.js

---

### **6. stores/**

Global state management files တွေထိန်းမယ့်နေရာ။
Redux, Zustand, Context API တို့ရေးမယ့် folder ဖြစ်ပါတယ်။

- store.js
- authStore.js
- themeStore.js

---

### **7. styles/**

Project-wide CSS, colors, typography တွေရေးမယ့်နေရာပါ။

- colors.css
- global.css
- theme.js

---

### **8. services/** ⭐ **အရေးကြီး**

API calls, backend ချိတ်ဆက်တာတွေအကုန်ရေးမယ့် folder ဖြစ်ပါတယ်။
Error တတ်တာတွေကလည်း API တွေကနေတက်တဲ့အတွက် service folder မှာသာ စစ်ဆေးရမှာပါ။

- api.js
- userService.js
- authService.js

---

### **9. utils/**

Repeated logic တွေတစ်နေရာတည်းရေးထားမယ့် file တွေပါ။

- dateFormat.js
- validateEmail.js
- calculateAge.js
- numberFormat.js

---

## ✔ Conclusion

ဒီ folder structure က React project တွေကို တစ်ပြေးညီ၊ သန့်ရှင်းပြီး maintainable ဖြစ်အောင် အထောက်အကူဖြစ်ပါသည်။
