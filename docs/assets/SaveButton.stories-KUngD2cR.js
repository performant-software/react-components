import{r as n,j as t}from"./iframe-DghFOpgQ.js";import{S as a}from"./SaveButton-Dge16N3N.js";import"./Button-iuDcJBC8.js";import"./extends-CCbyfPlC.js";import"./inheritsLoose-1HkgTRWY.js";import"./setPrototypeOf-DgZC2w_0.js";import"./getElementType-BfkAQi-X.js";import"./_getPrototype-dFVwFHqx.js";import"./Icon-mjlHcX0L.js";import"./Label-D6jdA4T9.js";import"./ModernAutoControlledComponent-CQFS8DUY.js";import"./assertThisInitialized-B9jnkVVz.js";import"./includes-CmY7u5ti.js";import"./toFinite-Dfj0KU41.js";import"./toNumber-DIkYOhwr.js";import"./forEach-DEEwiA35.js";import"./_arrayEach-DpGxo2Of.js";import"./Dimmer-BUsiBce2.js";import"./Portal-2r-zVD5F.js";import"./keyboardKey-BUY6_YSh.js";import"./objectWithoutPropertiesLoose-1QL-frMM.js";import"./map-DjrkERST.js";import"./Loader-DaE_Zv4o.js";import"./i18n-BlAkFxRx.js";import"./i18next-eNuDfwAU.js";const R={title:"Components/Semantic UI/SaveButton",component:a},e=()=>{const[r,o]=n.useState("");return t.jsxs("div",{children:[t.jsx(a,{onClick:()=>o("You have saved!")}),t.jsx("p",{children:r})]})},s=()=>{const[r,o]=n.useState(!1),[i,m]=n.useState(""),p=()=>{o(!0),setTimeout(()=>{m("You have saved!"),o(!1)},3e3)};return t.jsxs("div",{children:[t.jsx(a,{onClick:p,saving:r}),t.jsx("p",{children:i})]})};e.__docgenInfo={description:"",methods:[],displayName:"Default"};s.__docgenInfo={description:"",methods:[],displayName:"WithDelay"};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
  const [msg, setMsg] = useState("");
  return <div>
      <SaveButton onClick={() => setMsg("You have saved!")} />
      <p>{msg}</p>
    </div>;
}`,...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`() => {
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");
  const onSave = () => {
    setSaving(true);
    setTimeout(() => {
      setMsg("You have saved!");
      setSaving(false);
    }, 3000);
  };
  return <div>
      <SaveButton onClick={onSave} saving={saving} />
      <p>{msg}</p>
    </div>;
}`,...s.parameters?.docs?.source}}};const U=["Default","WithDelay"];export{e as Default,s as WithDelay,U as __namedExportsOrder,R as default};
