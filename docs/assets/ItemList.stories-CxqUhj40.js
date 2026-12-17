import{r as h,j as o}from"./iframe-DghFOpgQ.js";import{B as j}from"./Button-iuDcJBC8.js";import{H as s}from"./Header-Bh_CkfaI.js";import{_ as i}from"./index-default-B8-H6N8J.js";import{A as c}from"./AddModal-CQ8FkeNx.js";import{A as a}from"./Api-DGMTLhRm.js";import{L as q}from"./Loader-DaE_Zv4o.js";import{D as B}from"./Dimmer-BUsiBce2.js";import{_ as E}from"./index-default-C0I3bBxV.js";import{i as T}from"./i18n-BlAkFxRx.js";import{I as R}from"./Items-ewNl9zom.js";import{u as V,S as O}from"./DataList-4kP-ywMT.js";import{i as l}from"./Cars-2_9qFJX9.js";import{F}from"./FilterModal-BXicOsA4.js";import{u as d}from"./DragDrop-VcDCWqx1.js";import{V as U}from"./DataTable-J6aDOBbS.js";import"./extends-CCbyfPlC.js";import"./inheritsLoose-1HkgTRWY.js";import"./setPrototypeOf-DgZC2w_0.js";import"./getElementType-BfkAQi-X.js";import"./_getPrototype-dFVwFHqx.js";import"./Icon-mjlHcX0L.js";import"./Label-D6jdA4T9.js";import"./ModernAutoControlledComponent-CQFS8DUY.js";import"./assertThisInitialized-B9jnkVVz.js";import"./includes-CmY7u5ti.js";import"./toFinite-Dfj0KU41.js";import"./toNumber-DIkYOhwr.js";import"./forEach-DEEwiA35.js";import"./_arrayEach-DpGxo2Of.js";import"./map-DjrkERST.js";import"./Portal-2r-zVD5F.js";import"./keyboardKey-BUY6_YSh.js";import"./objectWithoutPropertiesLoose-1QL-frMM.js";import"./Modal-BWTsI-0i.js";import"./index-BON3tn7v.js";import"./_baseSet-CHCW-xCY.js";import"./_assignValue-wlBxhqFj.js";import"./_baseAssignValue-yJv1-bft.js";import"./_arrayReduce-CrxnWFSq.js";import"./isEmpty-CIv_nSFx.js";import"./index-DmYGb0Ib.js";import"./i18next-eNuDfwAU.js";import"./Segment-Cfb0Uws7.js";import"./Checkbox-D8t7FiAe.js";import"./Popup-y2Njhiqx.js";import"./createClass-CGi6Kyeu.js";import"./toPropertyKey-BdisF6oo.js";import"./Card-jjGsJBQl.js";import"./Item-mS9C25-r.js";import"./List-C_gpVWyB.js";import"./Confirm-DdAK_lwb.js";import"./Transition-BjK_pyUD.js";import"./filter-cRpTj5_E.js";import"./Pagination-WbFgTp46.js";import"./_isIterateeCall-CnbN5PRK.js";import"./Menu-CQYmUkDR.js";import"./deburr-FT-UPDc8.js";import"./Grid-BVKy3rFk.js";import"./DropdownButton-DylRQgOZ.js";import"./Dropdown-BPwi868C.js";import"./without-vLBu1GKe.js";import"./isArrayLikeObject-DSLl7ti9.js";import"./isEqual-mHuJTF3G.js";import"./EditModal-RcFs_pgz.js";import"./index.es28-Cba8ulip.js";import"./index.es3-Bmb8HJG3.js";import"./index.es33-DLgAQj1w.js";import"./Message-DFo10PhQ.js";import"./Toaster-5YHVhVf1.js";import"./FuzzyDate-CaPXcbci.js";import"./Form-CvFPSu3L.js";import"./Input-Bz3_PCRH.js";import"./DateInput-B5diZyxt.js";import"./AssociatedDropdown-ClRkYrgG.js";import"./index.es35-NGGuPWEW.js";import"./Trans-nZMytnm1.js";import"./context-nHk6Yas3.js";import"./Draggable-BVMFKBbU.js";import"./useDrop-DJiQ7BdT.js";import"./index-DAmsUc6h.js";import"./v4-BKrj-4V8.js";import"./redux-1N3yOUoT.js";import"./objectSpread2-xTxB_n9c.js";import"./defineProperty-BhpcgfZc.js";import"./Table-h1xs_tNi.js";const r=V(e=>{h.useEffect(()=>{const{page:p}=e;let{sortColumn:n="",sortDirection:y=O}=e;if(!n){const f=E.first(e.sort);f&&(n=f.value,f.direction&&(y=f.direction))}e.onSort(n,y,p)},[]);const u=h.useMemo(()=>e.isRowSelected&&e.items&&e.items.length&&E.every(e.items,e.isRowSelected.bind(void 0)),[e.items,e.isRowSelected]),M=h.useCallback(()=>{if(e.items&&e.isRowSelected&&e.onRowSelect){let p;u?p=[...e.items]:p=E.reject(e.items,e.isRowSelected.bind(void 0)),E.each(p,e.onRowSelect.bind(void 0))}},[u,e.isRowSelected,e.items,e.onRowSelect]);return o.jsxs(o.Fragment,{children:[o.jsx(B,{active:e.dimmable&&e.loading,inverted:!0,children:o.jsx(q,{content:T.t("Common.messages.loading")})}),o.jsx(R,{...e,buttons:[...e.buttons||[],{accept:()=>e.selectable,color:"green",content:u?T.t("ItemList.buttons.deselectAll"):T.t("ItemList.buttons.selectAll"),icon:"checkmark",onClick:M.bind(void 0)}]})]})});r.defaultProps={dimmable:!0,filters:{},searchable:!0};r.__docgenInfo={description:`An <code>ItemList</code> component can be used to render a list of records returned from an API. Under the
hood, the <code>DataList</code> component handles calling the API, storing the records, filters, etc, and
the <code>Items</code> component handles the presentation.`,methods:[],displayName:"ItemList",props:{collectionName:{required:!0,flowType:{name:"string"},description:"Name of the collection to retrieve from the API response."},defaultPerPage:{required:!1,flowType:{name:"number"},description:"The default number of records to display on a single page."},defaultSearch:{required:!1,flowType:{name:"string"},description:"The default value for the search input element."},defaultSort:{required:!1,flowType:{name:"string"},description:"The default value to use for sorting the list."},defaultSortDirection:{required:!1,flowType:{name:"string"},description:"The default direction in which to sort the list."},filters:{required:!1,flowType:{name:"signature",type:"object",raw:`{
  component: ComponentType<any>,
  defaults?: any,
  props?: any,
  onChange?: (filter: any) => Promise<any>,
  showLabels?: boolean
}`,signature:{properties:[{key:"component",value:{name:"ComponentType",elements:[{name:"any"}],raw:"ComponentType<any>",required:!0}},{key:"defaults",value:{name:"any",required:!1}},{key:"props",value:{name:"any",required:!1}},{key:"onChange",value:{name:"signature",type:"function",raw:"(filter: any) => Promise<any>",signature:{arguments:[{name:"filter",type:{name:"any"}}],return:{name:"Promise",elements:[{name:"any"}],raw:"Promise<any>"}},required:!1}},{key:"showLabels",value:{name:"boolean",required:!1}}]}},description:`If provided, the passed <code>component</code> will be rendered when the filter button is clicked.
<br />
<br />

Values passed in the <code>defaults</code> and <code>props</code> properties will be made available in the
passed component.
<br />
<br />

The <code>onChange</code> callback will fire when the filters are modified. This action will also reload the list,
passing the new filters the <code>onLoad</code> callback.`,defaultValue:{value:"{}",computed:!1}},onDelete:{required:!1,flowType:{name:"signature",type:"function",raw:"(item: any) => Promise<any>",signature:{arguments:[{name:"item",type:{name:"any"}}],return:{name:"Promise",elements:[{name:"any"}],raw:"Promise<any>"}}},description:`Callback fired when the "delete" action is clicked.
@param item`},onDeleteAll:{required:!1,flowType:{name:"signature",type:"function",raw:"() => Promise<any>",signature:{arguments:[],return:{name:"Promise",elements:[{name:"any"}],raw:"Promise<any>"}}},description:`Callback fired when the "delete all" action is clicked. This action is typically renedered in the header and will
apply to every item in the list.`},onLoad:{required:!0,flowType:{name:"signature",type:"function",raw:"(params: any) => Promise<any>",signature:{arguments:[{name:"params",type:{name:"any"}}],return:{name:"Promise",elements:[{name:"any"}],raw:"Promise<any>"}}},description:"Callback fired when loading the list of items from an API. This callback is fired any time the list changes."},onReload:{required:!1,flowType:{name:"signature",type:"function",raw:"(state: any) => any",signature:{arguments:[{name:"state",type:{name:"any"}}],return:{name:"any"}}},description:`Callback fired when the list is reloaded as a result of an operation outside of this component.

@param state`},onSave:{required:!1,flowType:{name:"signature",type:"function",raw:"(item: any) => Promise<any>",signature:{arguments:[{name:"item",type:{name:"any"}}],return:{name:"Promise",elements:[{name:"any"}],raw:"Promise<any>"}}},description:"Callback fired when an item is saved via the add/edit modal."},perPageOptions:{required:!1,flowType:{name:"Array",elements:[{name:"number"}],raw:"Array<number>"},description:"The numeric list of options to allow the user to select for the number of records to display per page."},polling:{required:!1,flowType:{name:"number"},description:`If provided, the <code>onLoad</code> callback will fire after a timeout of the passed number of milliseconds. This
can be useful in order to show progress (file upload, download, etc) that must be retrieved from the server.`},reload:{required:!1,flowType:{name:"boolean"},description:`If true, the data for the list will be re-fetched. This is useful for operations that change the state of the
list outside of this component.`},resolveErrors:{required:!1,flowType:{name:"signature",type:"function",raw:"(error: any) => Array<string>",signature:{arguments:[{name:"error",type:{name:"any"}}],return:{name:"Array",elements:[{name:"string"}],raw:"Array<string>"}}},description:`Callback fired when an error occurs. The passed error can take any form and is up to the consuming component to
interpret. The return value should be an array of user-friendly error messages.`},saved:{required:!1,flowType:{name:"boolean"},description:`Used to inform the list that an external save has taken place. When set to <code>true</code>, a success toaster
will display.`},searchable:{required:!1,flowType:{name:"boolean"},description:"If <code>true</code>, this component will render a search input element in the list header.",defaultValue:{value:"true",computed:!1}},session:{required:!1,flowType:{name:"signature",type:"object",raw:`{
  key: string,
  storage: typeof sessionStorage
}`,signature:{properties:[{key:"key",value:{name:"string",required:!0}},{key:"storage",value:{name:"sessionStorage",required:!0}}]}},description:`If provided, list properties (page number, columns, filters, etc) will be stored in the passed storage element
and rehydrated each time the component is mounted. This is useful in order to persist filters, searches, and
other properties when a user navigates away from the list.`},updateItem:{required:!1,flowType:{name:"any"},description:`The item in the list to update. This is useful if the items can be modified outside of the list and should
reflect the changes without loading the entire list.`},dimmable:{required:!1,flowType:{name:"boolean"},description:"If `true`, a dimmer will be displayed over the list component.",defaultValue:{value:"true",computed:!1}},onSort:{required:!0,flowType:{name:"signature",type:"function",raw:"(column: string, direction: ?string, page?: number) => void",signature:{arguments:[{name:"column",type:{name:"string"}},{name:"direction",type:{name:"string",nullable:!0}},{name:"page",type:{name:"number"}}],return:{name:"void"}}},description:`Callback fired when the sort dropdown is changed. This prop is provided by the <code>DataList</code>
higher-order component.`},sort:{required:!1,flowType:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
  key: any,
  value: any,
  text: string,
  direction: ?string
}`,signature:{properties:[{key:"key",value:{name:"any",required:!0}},{key:"value",value:{name:"any",required:!0}},{key:"text",value:{name:"string",required:!0}},{key:"direction",value:{name:"string",nullable:!0,required:!0}}]}}],raw:"Array<Sort>"},description:`An array of sort attributes to apply to the list. The values provided will display in a dropdown in the
list header.`},sortColumn:{required:!1,flowType:{name:"string"},description:"Name of the current sort column."},sortDirection:{required:!1,flowType:{name:"string"},description:"Current sort direction (ascending or descending)."}}};const{action:t}=__STORYBOOK_MODULE_ACTIONS__,Lt={title:"Components/Semantic UI/ItemList",component:r},m=[{name:"edit"},{name:"copy"},{name:"delete"}],g=d(()=>o.jsx(r,{actions:m,collectionName:"items",onCopy:t("copy"),onLoad:e=>a.onLoad(i.extend(e,{items:l,perPage:10})),onDelete:t("delete"),onSave:t("save"),renderDescription:e=>e.vin,renderExtra:e=>e.address,renderHeader:e=>o.jsx(s,{content:e.model}),renderMeta:e=>e.make,searchable:!0})),v=d(()=>o.jsx(r,{actions:m,collectionName:"items",modal:{component:c},onCopy:t("copy"),onLoad:e=>a.onLoad(i.extend(e,{items:l,perPage:10})),onDelete:t("delete"),onSave:()=>(t("save")(),Promise.resolve()),renderDescription:e=>e.vin,renderExtra:e=>e.address,renderHeader:e=>o.jsx(s,{content:e.model}),renderMeta:e=>e.make,searchable:!0})),b=d(()=>o.jsx(r,{actions:m,collectionName:"items",defaultView:U.grid,onCopy:t("copy"),onLoad:e=>a.onLoad(i.extend(e,{items:l,perPage:20})),onDelete:t("delete"),onSave:t("save"),renderDescription:e=>e.vin,renderExtra:e=>e.address,renderHeader:e=>o.jsx(s,{content:e.model}),renderMeta:e=>e.make,searchable:!0})),D=d(()=>o.jsx(r,{actions:m,collectionName:"items",deleteButton:{color:"red",location:"top"},modal:{component:c},onCopy:t("copy"),onLoad:e=>a.onLoad(i.extend(e,{items:l,perPage:10})),onDelete:t("delete"),onDeleteAll:t("delete all"),onSave:()=>Promise.resolve(),renderDescription:e=>e.vin,renderExtra:e=>e.address,renderHeader:e=>o.jsx(s,{content:e.model}),renderMeta:e=>e.make,searchable:!0})),x=d(()=>o.jsx(r,{actions:m,collectionName:"items",onCopy:t("copy"),onLoad:a.onLoadEmpty.bind(void 0),onDelete:t("delete"),onSave:t("save"),renderDescription:e=>e.vin,renderExtra:e=>e.address,renderHeader:e=>o.jsx(s,{content:e.model}),renderMeta:e=>e.make,searchable:!0})),L=d(()=>o.jsx(r,{actions:m,collectionName:"items",modal:{component:c},onCopy:t("copy"),onLoad:a.onLoadEmpty.bind(void 0),onDelete:t("delete"),onSave:()=>Promise.resolve(),renderDescription:e=>e.vin,renderExtra:e=>e.address,renderHeader:e=>o.jsx(s,{content:e.model}),renderMeta:e=>e.make,searchable:!0})),S=d(()=>o.jsx(r,{actions:m,buttons:[{render:()=>o.jsx(j,{content:"Button 1",onClick:t("button1")})},{location:"bottom",render:()=>o.jsx(j,{content:"Button 2",onClick:t("button2")})}],collectionName:"items",modal:{component:c},onCopy:t("copy"),onLoad:e=>a.onLoad(i.extend(e,{items:l,perPage:10})),onDelete:t("delete"),onSave:()=>Promise.resolve(),renderDescription:e=>e.vin,renderExtra:e=>e.address,renderHeader:e=>o.jsx(s,{content:e.model}),renderMeta:e=>e.make,searchable:!0})),w=d(()=>o.jsx(r,{actions:m,collectionName:"items",filters:{component:F},modal:{component:c},onCopy:t("copy"),onLoad:e=>a.onLoad(i.extend(e,{items:l,perPage:10})),onDelete:t("delete"),onSave:()=>Promise.resolve(),renderDescription:e=>e.vin,renderExtra:e=>e.address,renderHeader:e=>o.jsx(s,{content:e.model}),renderMeta:e=>e.make,searchable:!0})),k=d(()=>o.jsx(r,{actions:m,collectionName:"items",modal:{component:c},onCopy:t("copy"),onLoad:e=>a.onLoad(i.extend(e,{items:l,perPage:10})),onDelete:t("delete"),onSave:()=>Promise.resolve(),renderDescription:e=>e.vin,renderExtra:e=>e.address,renderHeader:e=>o.jsx(s,{content:e.model}),renderMeta:e=>e.make,searchable:!0,saved:!0})),I=d(()=>o.jsx(r,{actions:m,collectionName:"items",onCopy:t("copy"),onLoad:e=>a.sleep(5e3).then(()=>a.onLoad(i.extend(e,{items:l,perPage:10}))),onDelete:t("delete"),onSave:t("save"),renderDescription:e=>e.vin,renderExtra:e=>e.address,renderHeader:e=>o.jsx(s,{content:e.model}),renderMeta:e=>e.make,searchable:!0})),P=d(()=>o.jsx(r,{actions:m,collectionName:"items",modal:{component:c},onCopy:t("copy"),onLoad:e=>a.onLoad(i.extend(e,{items:l,perPage:10})),onDelete:t("delete"),onSave:()=>Promise.resolve(),polling:5e3,renderDescription:e=>e.vin,renderExtra:e=>e.address,renderHeader:e=>o.jsx(s,{content:e.model}),renderMeta:e=>e.make,searchable:!0})),C=d(()=>o.jsx(r,{actions:m,collectionName:"items",onCopy:t("copy"),onLoad:e=>a.onLoad(i.extend(e,{items:l,perPage:10})),onDelete:t("delete"),onSave:t("save"),renderDescription:e=>e.vin,renderExtra:e=>e.address,renderHeader:e=>o.jsx(s,{content:e.model}),renderMeta:e=>e.make,searchable:!0,sort:[{key:"make",value:"make",text:"Make"},{key:"model",value:"model",text:"Model"},{key:"vin",value:"vin",text:"VIN"}]})),_=d(()=>{const[e,u]=h.useState([]),M=h.useCallback(n=>i.contains(e,n.id),[e]),p=h.useCallback(n=>{M(n)?u(y=>i.filter(y,f=>f!==n.id)):u(y=>[...y,n.id])},[e]);return o.jsx(r,{actions:m,collectionName:"items",isRowSelected:M.bind(void 0),modal:{component:c},onCopy:t("copy"),onLoad:n=>a.onLoad(i.extend(n,{items:l,perPage:10})),onDelete:t("delete"),onRowSelect:p.bind(void 0),onSave:t("save"),renderDescription:n=>n.vin,renderExtra:n=>n.address,renderHeader:n=>o.jsx(s,{content:n.model}),renderMeta:n=>n.make,searchable:!0,selectable:!0})}),N=d(()=>o.jsx(r,{actions:m,collectionName:"items",onCopy:t("copy"),onLoad:e=>a.onLoad(i.extend(e,{items:l,perPage:10})),onDelete:t("delete"),onSave:t("save"),renderDescription:e=>e.vin,renderExtra:e=>e.address,renderHeader:e=>o.jsx(s,{content:e.model}),renderMeta:e=>e.make,searchable:!0,sort:[{key:"make",value:"make",text:"Make",direction:"descending"},{key:"model",value:"model",text:"Model"},{key:"vin",value:"vin",text:"VIN",direction:"descending"}]})),A=d(()=>o.jsx(r,{actions:m,collectionName:"items",onCopy:t("copy"),onLoad:e=>a.onLoad(i.extend(e,{items:l,perPage:10})),hideToggle:!0,onDelete:t("delete"),onSave:t("save"),renderDescription:e=>e.vin,renderExtra:e=>e.address,renderHeader:e=>o.jsx(s,{content:e.model}),renderListHeader:()=>o.jsx(j,{icon:"world",onClick:t("custom-list-header")}),renderMeta:e=>e.make,searchable:!0})),H=d(()=>o.jsx(r,{actions:m,collectionName:"items",onCopy:t("copy"),onLoad:e=>a.onLoad(i.extend(e,{items:l,perPage:10})),hideToggle:!0,onDelete:t("delete"),onSave:t("save"),renderDescription:e=>e.vin,renderExtra:e=>e.address,renderHeader:e=>o.jsx(s,{content:e.model}),renderMeta:e=>e.make,searchable:!1}));g.__docgenInfo={description:"",methods:[],displayName:"Default"};v.__docgenInfo={description:"",methods:[],displayName:"AddButton"};b.__docgenInfo={description:"",methods:[],displayName:"DefaultView"};D.__docgenInfo={description:"",methods:[],displayName:"DeleteAllButton"};x.__docgenInfo={description:"",methods:[],displayName:"Empty"};L.__docgenInfo={description:"",methods:[],displayName:"EmptyAddButton"};S.__docgenInfo={description:"",methods:[],displayName:"ExtraButtons"};w.__docgenInfo={description:"",methods:[],displayName:"Filters"};k.__docgenInfo={description:"",methods:[],displayName:"InitialSave"};I.__docgenInfo={description:"",methods:[],displayName:"Loading"};P.__docgenInfo={description:"",methods:[],displayName:"Polling"};C.__docgenInfo={description:"",methods:[],displayName:"Sortable"};_.__docgenInfo={description:"",methods:[],displayName:"Selectable"};N.__docgenInfo={description:"",methods:[],displayName:"SortDescending"};A.__docgenInfo={description:"",methods:[],displayName:"CustomListHeader"};H.__docgenInfo={description:"",methods:[],displayName:"NoListHeader"};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`useDragDrop(() => <ItemList actions={actions} collectionName='items' onCopy={action('copy')} onLoad={params => Api.onLoad(_.extend(params, {
  items,
  perPage: 10
}))} onDelete={action('delete')} onSave={action('save')} renderDescription={item => item.vin} renderExtra={item => item.address} renderHeader={item => <Header content={item.model} />} renderMeta={item => item.make} searchable />)`,...g.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`useDragDrop(() => <ItemList actions={actions} collectionName='items' modal={{
  component: AddModal
}} onCopy={action('copy')} onLoad={params => Api.onLoad(_.extend(params, {
  items,
  perPage: 10
}))} onDelete={action('delete')} onSave={() => {
  action('save')();
  return Promise.resolve();
}} renderDescription={item => item.vin} renderExtra={item => item.address} renderHeader={item => <Header content={item.model} />} renderMeta={item => item.make} searchable />)`,...v.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`useDragDrop(() => <ItemList actions={actions} collectionName='items' defaultView={Views.grid} onCopy={action('copy')} onLoad={params => Api.onLoad(_.extend(params, {
  items,
  perPage: 20
}))} onDelete={action('delete')} onSave={action('save')} renderDescription={item => item.vin} renderExtra={item => item.address} renderHeader={item => <Header content={item.model} />} renderMeta={item => item.make} searchable />)`,...b.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`useDragDrop(() => <ItemList actions={actions} collectionName='items' deleteButton={{
  color: 'red',
  location: 'top'
}} modal={{
  component: AddModal
}} onCopy={action('copy')} onLoad={params => Api.onLoad(_.extend(params, {
  items,
  perPage: 10
}))} onDelete={action('delete')} onDeleteAll={action('delete all')} onSave={() => Promise.resolve()} renderDescription={item => item.vin} renderExtra={item => item.address} renderHeader={item => <Header content={item.model} />} renderMeta={item => item.make} searchable />)`,...D.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:"useDragDrop(() => <ItemList actions={actions} collectionName='items' onCopy={action('copy')} onLoad={Api.onLoadEmpty.bind(this)} onDelete={action('delete')} onSave={action('save')} renderDescription={item => item.vin} renderExtra={item => item.address} renderHeader={item => <Header content={item.model} />} renderMeta={item => item.make} searchable />)",...x.parameters?.docs?.source}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`useDragDrop(() => <ItemList actions={actions} collectionName='items' modal={{
  component: AddModal
}} onCopy={action('copy')} onLoad={Api.onLoadEmpty.bind(this)} onDelete={action('delete')} onSave={() => Promise.resolve()} renderDescription={item => item.vin} renderExtra={item => item.address} renderHeader={item => <Header content={item.model} />} renderMeta={item => item.make} searchable />)`,...L.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`useDragDrop(() => <ItemList actions={actions} buttons={[{
  render: () => <Button content='Button 1' onClick={action('button1')} />
}, {
  location: 'bottom',
  render: () => <Button content='Button 2' onClick={action('button2')} />
}]} collectionName='items' modal={{
  component: AddModal
}} onCopy={action('copy')} onLoad={params => Api.onLoad(_.extend(params, {
  items,
  perPage: 10
}))} onDelete={action('delete')} onSave={() => Promise.resolve()} renderDescription={item => item.vin} renderExtra={item => item.address} renderHeader={item => <Header content={item.model} />} renderMeta={item => item.make} searchable />)`,...S.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`useDragDrop(() => <ItemList actions={actions} collectionName='items' filters={{
  component: FilterModal
}} modal={{
  component: AddModal
}} onCopy={action('copy')} onLoad={params => Api.onLoad(_.extend(params, {
  items,
  perPage: 10
}))} onDelete={action('delete')} onSave={() => Promise.resolve()} renderDescription={item => item.vin} renderExtra={item => item.address} renderHeader={item => <Header content={item.model} />} renderMeta={item => item.make} searchable />)`,...w.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`useDragDrop(() => <ItemList actions={actions} collectionName='items' modal={{
  component: AddModal
}} onCopy={action('copy')} onLoad={params => Api.onLoad(_.extend(params, {
  items,
  perPage: 10
}))} onDelete={action('delete')} onSave={() => Promise.resolve()} renderDescription={item => item.vin} renderExtra={item => item.address} renderHeader={item => <Header content={item.model} />} renderMeta={item => item.make} searchable saved />)`,...k.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`useDragDrop(() => <ItemList actions={actions} collectionName='items' onCopy={action('copy')} onLoad={params => Api.sleep(5000).then(() => Api.onLoad(_.extend(params, {
  items,
  perPage: 10
})))} onDelete={action('delete')} onSave={action('save')} renderDescription={item => item.vin} renderExtra={item => item.address} renderHeader={item => <Header content={item.model} />} renderMeta={item => item.make} searchable />)`,...I.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`useDragDrop(() => <ItemList actions={actions} collectionName='items' modal={{
  component: AddModal
}} onCopy={action('copy')} onLoad={params => Api.onLoad(_.extend(params, {
  items,
  perPage: 10
}))} onDelete={action('delete')} onSave={() => Promise.resolve()} polling={5000} renderDescription={item => item.vin} renderExtra={item => item.address} renderHeader={item => <Header content={item.model} />} renderMeta={item => item.make} searchable />)`,...P.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`useDragDrop(() => <ItemList actions={actions} collectionName='items' onCopy={action('copy')} onLoad={params => Api.onLoad(_.extend(params, {
  items,
  perPage: 10
}))} onDelete={action('delete')} onSave={action('save')} renderDescription={item => item.vin} renderExtra={item => item.address} renderHeader={item => <Header content={item.model} />} renderMeta={item => item.make} searchable sort={[{
  key: 'make',
  value: 'make',
  text: 'Make'
}, {
  key: 'model',
  value: 'model',
  text: 'Model'
}, {
  key: 'vin',
  value: 'vin',
  text: 'VIN'
}]} />)`,...C.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`useDragDrop(() => {
  const [selectedItems, setSelectedItems] = useState([]);

  /**
   * Returns true if the passed item is in the list of selected items.
   *
   * @type {function(*): *}
   */
  const isSelected = useCallback(item => _.contains(selectedItems, item.id), [selectedItems]);

  /**
   * Removes the passed item from the list of selected items if selected. Adds the passed item to the list of selected
   * items if not selected.
   *
   * @type {(function(*=): void)|*}
   */
  const onRowSelect = useCallback(item => {
    if (isSelected(item)) {
      setSelectedItems(prevItems => _.filter(prevItems, id => id !== item.id));
    } else {
      setSelectedItems(prevItems => [...prevItems, item.id]);
    }
  }, [selectedItems]);
  return <ItemList actions={actions} collectionName='items' isRowSelected={isSelected.bind(this)} modal={{
    component: AddModal
  }} onCopy={action('copy')} onLoad={params => Api.onLoad(_.extend(params, {
    items,
    perPage: 10
  }))} onDelete={action('delete')} onRowSelect={onRowSelect.bind(this)} onSave={action('save')} renderDescription={item => item.vin} renderExtra={item => item.address} renderHeader={item => <Header content={item.model} />} renderMeta={item => item.make} searchable selectable />;
})`,..._.parameters?.docs?.source}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`useDragDrop(() => <ItemList actions={actions} collectionName='items' onCopy={action('copy')} onLoad={params => Api.onLoad(_.extend(params, {
  items,
  perPage: 10
}))} onDelete={action('delete')} onSave={action('save')} renderDescription={item => item.vin} renderExtra={item => item.address} renderHeader={item => <Header content={item.model} />} renderMeta={item => item.make} searchable sort={[{
  key: 'make',
  value: 'make',
  text: 'Make',
  direction: 'descending'
}, {
  key: 'model',
  value: 'model',
  text: 'Model'
}, {
  key: 'vin',
  value: 'vin',
  text: 'VIN',
  direction: 'descending'
}]} />)`,...N.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`useDragDrop(() => <ItemList actions={actions} collectionName='items' onCopy={action('copy')} onLoad={params => Api.onLoad(_.extend(params, {
  items,
  perPage: 10
}))} hideToggle onDelete={action('delete')} onSave={action('save')} renderDescription={item => item.vin} renderExtra={item => item.address} renderHeader={item => <Header content={item.model} />} renderListHeader={() => <Button icon='world' onClick={action('custom-list-header')} />} renderMeta={item => item.make} searchable />)`,...A.parameters?.docs?.source}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`useDragDrop(() => <ItemList actions={actions} collectionName='items' onCopy={action('copy')} onLoad={params => Api.onLoad(_.extend(params, {
  items,
  perPage: 10
}))} hideToggle onDelete={action('delete')} onSave={action('save')} renderDescription={item => item.vin} renderExtra={item => item.address} renderHeader={item => <Header content={item.model} />} renderMeta={item => item.make} searchable={false} />)`,...H.parameters?.docs?.source}}};const St=["Default","AddButton","DefaultView","DeleteAllButton","Empty","EmptyAddButton","ExtraButtons","Filters","InitialSave","Loading","Polling","Sortable","Selectable","SortDescending","CustomListHeader","NoListHeader"];export{v as AddButton,A as CustomListHeader,g as Default,b as DefaultView,D as DeleteAllButton,x as Empty,L as EmptyAddButton,S as ExtraButtons,w as Filters,k as InitialSave,I as Loading,H as NoListHeader,P as Polling,_ as Selectable,N as SortDescending,C as Sortable,St as __namedExportsOrder,Lt as default};
