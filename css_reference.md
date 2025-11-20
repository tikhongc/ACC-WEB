div#app 的 css样式：
element.style {
}
#app {
    height: 100%;
}
* {
    box-sizing: border-box;
}
用户代理样式表
div {
    display: block;
    unicode-bidi: isolate;
}
html, body {
    width: 100%;
    height: 100%;
    margin: 0;
    padding: 0;
    font-size: 14px;
    background-color: var(--color-bg-1);
    -moz-osx-font-smoothing: grayscale;
    -webkit-font-smoothing: antialiased;
}
body {
    font-size: 14px;
    font-family: Inter, -apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, noto sans, Microsoft YaHei, Helvetica Neue, Helvetica, Arial, sans-serif;
}
body {
    --color-white: #ffffff;
    --color-black: #000000;
    --color-border: rgb(var(--gray-3));
    --color-bg-popup: var(--color-bg-5);
    --color-bg-1: #fff;
    --color-bg-2: #fff;
    --color-bg-3: #fff;
    --color-bg-4: #fff;
    --color-bg-5: #fff;
    --color-bg-white: #fff;
    --color-neutral-1: rgb(var(--gray-1));
    --color-neutral-2: rgb(var(--gray-2));
    --color-neutral-3: rgb(var(--gray-3));
    --color-neutral-4: rgb(var(--gray-4));
    --color-neutral-5: rgb(var(--gray-5));
    --color-neutral-6: rgb(var(--gray-6));
    --color-neutral-7: rgb(var(--gray-7));
    --color-neutral-8: rgb(var(--gray-8));
    --color-neutral-9: rgb(var(--gray-9));
    --color-neutral-10: rgb(var(--gray-10));
    --color-text-1: var(--color-neutral-10);
    --color-text-2: var(--color-neutral-8);
    --color-text-3: var(--color-neutral-6);
    --color-text-4: var(--color-neutral-4);
    --color-border-1: var(--color-neutral-2);
    --color-border-2: var(--color-neutral-3);
    --color-border-3: var(--color-neutral-4);
    --color-border-4: var(--color-neutral-6);
    --color-fill-1: var(--color-neutral-1);
    --color-fill-2: var(--color-neutral-2);
    --color-fill-3: var(--color-neutral-3);
    --color-fill-4: var(--color-neutral-4);
    --color-primary-light-1: rgb(var(--primary-1));
    --color-primary-light-2: rgb(var(--primary-2));
    --color-primary-light-3: rgb(var(--primary-3));
    --color-primary-light-4: rgb(var(--primary-4));
    --color-link-light-1: rgb(var(--link-1));
    --color-link-light-2: rgb(var(--link-2));
    --color-link-light-3: rgb(var(--link-3));
    --color-link-light-4: rgb(var(--link-4));
    --color-secondary: var(--color-neutral-2);
    --color-secondary-hover: var(--color-neutral-3);
    --color-secondary-active: var(--color-neutral-4);
    --color-secondary-disabled: var(--color-neutral-1);
    --color-danger-light-1: rgb(var(--danger-1));
    --color-danger-light-2: rgb(var(--danger-2));
    --color-danger-light-3: rgb(var(--danger-3));
    --color-danger-light-4: rgb(var(--danger-4));
    --color-success-light-1: rgb(var(--success-1));
    --color-success-light-2: rgb(var(--success-2));
    --color-success-light-3: rgb(var(--success-3));
    --color-success-light-4: rgb(var(--success-4));
    --color-warning-light-1: rgb(var(--warning-1));
    --color-warning-light-2: rgb(var(--warning-2));
    --color-warning-light-3: rgb(var(--warning-3));
    --color-warning-light-4: rgb(var(--warning-4));
    --border-radius-none: 0;
    --border-radius-small: 2px;
    --border-radius-medium: 4px;
    --border-radius-large: 8px;
    --border-radius-circle: 50%;
    --color-tooltip-bg: rgb(var(--gray-10));
    --color-spin-layer-bg: rgba(255, 255, 255, .6);
    --color-menu-dark-bg: #232324;
    --color-menu-light-bg: #ffffff;
    --color-menu-dark-hover: rgba(255, 255, 255, .04);
    --color-mask-bg: rgba(29, 33, 41, .6);
}
body {
    --red-1: 255, 236, 232;
    --red-2: 253, 205, 197;
    --red-3: 251, 172, 163;
    --red-4: 249, 137, 129;
    --red-5: 247, 101, 96;
    --red-6: 245, 63, 63;
    --red-7: 203, 39, 45;
    --red-8: 161, 21, 30;
    --red-9: 119, 8, 19;
    --red-10: 77, 0, 10;
    --orangered-1: 255, 243, 232;
    --orangered-2: 253, 221, 195;
    --orangered-3: 252, 197, 159;
    --orangered-4: 250, 172, 123;
    --orangered-5: 249, 144, 87;
    --orangered-6: 247, 114, 52;
    --orangered-7: 204, 81, 32;
    --orangered-8: 162, 53, 17;
    --orangered-9: 119, 31, 6;
    --orangered-10: 77, 14, 0;
    --orange-1: 255, 247, 232;
    --orange-2: 255, 228, 186;
    --orange-3: 255, 207, 139;
    --orange-4: 255, 182, 93;
    --orange-5: 255, 154, 46;
    --orange-6: 255, 125, 0;
    --orange-7: 210, 95, 0;
    --orange-8: 166, 69, 0;
    --orange-9: 121, 46, 0;
    --orange-10: 77, 27, 0;
    --gold-1: 255, 252, 232;
    --gold-2: 253, 244, 191;
    --gold-3: 252, 233, 150;
    --gold-4: 250, 220, 109;
    --gold-5: 249, 204, 69;
    --gold-6: 247, 186, 30;
    --gold-7: 204, 146, 19;
    --gold-8: 162, 109, 10;
    --gold-9: 119, 75, 4;
    --gold-10: 77, 45, 0;
    --yellow-1: 254, 255, 232;
    --yellow-2: 254, 254, 190;
    --yellow-3: 253, 250, 148;
    --yellow-4: 252, 242, 107;
    --yellow-5: 251, 232, 66;
    --yellow-6: 250, 220, 25;
    --yellow-7: 207, 175, 15;
    --yellow-8: 163, 132, 8;
    --yellow-9: 120, 93, 3;
    --yellow-10: 77, 56, 0;
    --lime-1: 252, 255, 232;
    --lime-2: 237, 248, 187;
    --lime-3: 220, 241, 144;
    --lime-4: 201, 233, 104;
    --lime-5: 181, 226, 65;
    --lime-6: 159, 219, 29;
    --lime-7: 126, 183, 18;
    --lime-8: 95, 148, 10;
    --lime-9: 67, 112, 4;
    --lime-10: 42, 77, 0;
    --green-1: 232, 255, 234;
    --green-2: 175, 240, 181;
    --green-3: 123, 225, 136;
    --green-4: 76, 210, 99;
    --green-5: 35, 195, 67;
    --green-6: 0, 180, 42;
    --green-7: 0, 154, 41;
    --green-8: 0, 128, 38;
    --green-9: 0, 102, 34;
    --green-10: 0, 77, 28;
    --cyan-1: 232, 255, 251;
    --cyan-2: 183, 244, 236;
    --cyan-3: 137, 233, 224;
    --cyan-4: 94, 223, 214;
    --cyan-5: 55, 212, 207;
    --cyan-6: 20, 201, 201;
    --cyan-7: 13, 165, 170;
    --cyan-8: 7, 130, 139;
    --cyan-9: 3, 97, 108;
    --cyan-10: 0, 66, 77;
    --blue-1: 232, 247, 255;
    --blue-2: 195, 231, 254;
    --blue-3: 159, 212, 253;
    --blue-4: 123, 192, 252;
    --blue-5: 87, 169, 251;
    --blue-6: 52, 145, 250;
    --blue-7: 32, 108, 207;
    --blue-8: 17, 75, 163;
    --blue-9: 6, 48, 120;
    --blue-10: 0, 26, 77;
    --arcoblue-1: 232, 243, 255;
    --arcoblue-2: 190, 218, 255;
    --arcoblue-3: 148, 191, 255;
    --arcoblue-4: 106, 161, 255;
    --arcoblue-5: 64, 128, 255;
    --arcoblue-6: 22, 93, 255;
    --arcoblue-7: 14, 66, 210;
    --arcoblue-8: 7, 44, 166;
    --arcoblue-9: 3, 26, 121;
    --arcoblue-10: 0, 13, 77;
    --purple-1: 245, 232, 255;
    --purple-2: 221, 190, 246;
    --purple-3: 195, 150, 237;
    --purple-4: 168, 113, 227;
    --purple-5: 141, 78, 218;
    --purple-6: 114, 46, 209;
    --purple-7: 85, 29, 176;
    --purple-8: 60, 16, 143;
    --purple-9: 39, 6, 110;
    --purple-10: 22, 0, 77;
    --pinkpurple-1: 255, 232, 251;
    --pinkpurple-2: 247, 186, 239;
    --pinkpurple-3: 240, 142, 230;
    --pinkpurple-4: 232, 101, 223;
    --pinkpurple-5: 225, 62, 219;
    --pinkpurple-6: 217, 26, 217;
    --pinkpurple-7: 176, 16, 182;
    --pinkpurple-8: 138, 9, 147;
    --pinkpurple-9: 101, 3, 112;
    --pinkpurple-10: 66, 0, 77;
    --magenta-1: 255, 232, 241;
    --magenta-2: 253, 194, 219;
    --magenta-3: 251, 157, 199;
    --magenta-4: 249, 121, 183;
    --magenta-5: 247, 84, 168;
    --magenta-6: 245, 49, 157;
    --magenta-7: 203, 30, 131;
    --magenta-8: 161, 16, 105;
    --magenta-9: 119, 6, 79;
    --magenta-10: 77, 0, 52;
    --gray-1: 247, 248, 250;
    --gray-2: 242, 243, 245;
    --gray-3: 229, 230, 235;
    --gray-4: 201, 205, 212;
    --gray-5: 169, 174, 184;
    --gray-6: 134, 144, 156;
    --gray-7: 107, 119, 133;
    --gray-8: 78, 89, 105;
    --gray-9: 39, 46, 59;
    --gray-10: 29, 33, 41;
    --success-1: var(--green-1);
    --success-2: var(--green-2);
    --success-3: var(--green-3);
    --success-4: var(--green-4);
    --success-5: var(--green-5);
    --success-6: var(--green-6);
    --success-7: var(--green-7);
    --success-8: var(--green-8);
    --success-9: var(--green-9);
    --success-10: var(--green-10);
    --primary-1: var(--arcoblue-1);
    --primary-2: var(--arcoblue-2);
    --primary-3: var(--arcoblue-3);
    --primary-4: var(--arcoblue-4);
    --primary-5: var(--arcoblue-5);
    --primary-6: var(--arcoblue-6);
    --primary-7: var(--arcoblue-7);
    --primary-8: var(--arcoblue-8);
    --primary-9: var(--arcoblue-9);
    --primary-10: var(--arcoblue-10);
    --danger-1: var(--red-1);
    --danger-2: var(--red-2);
    --danger-3: var(--red-3);
    --danger-4: var(--red-4);
    --danger-5: var(--red-5);
    --danger-6: var(--red-6);
    --danger-7: var(--red-7);
    --danger-8: var(--red-8);
    --danger-9: var(--red-9);
    --danger-10: var(--red-10);
    --warning-1: var(--orange-1);
    --warning-2: var(--orange-2);
    --warning-3: var(--orange-3);
    --warning-4: var(--orange-4);
    --warning-5: var(--orange-5);
    --warning-6: var(--orange-6);
    --warning-7: var(--orange-7);
    --warning-8: var(--orange-8);
    --warning-9: var(--orange-9);
    --warning-10: var(--orange-10);
    --link-1: var(--arcoblue-1);
    --link-2: var(--arcoblue-2);
    --link-3: var(--arcoblue-3);
    --link-4: var(--arcoblue-4);
    --link-5: var(--arcoblue-5);
    --link-6: var(--arcoblue-6);
    --link-7: var(--arcoblue-7);
    --link-8: var(--arcoblue-8);
    --link-9: var(--arcoblue-9);
    --link-10: var(--arcoblue-10);
}
html {
    line-height: 1.15;
    -webkit-text-size-adjust: 100%;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
}


div.arco-div:
element.style {
    height: 100%;
    width: 100%;
}
.arco-spin {
    display: inline-block;
}
* {
    box-sizing: border-box;
}
用户代理样式表
div {
    display: block;
    unicode-bidi: isolate;
}
div.container:
.container[data-v-9cf76d12] {
    height: 100%;
    width: 100%;
    display: flex;
}
* {
    box-sizing: border-box;
}
用户代理样式表
div {
    display: block;
    unicode-bidi: isolate;
}

div.home-menu:
element.style {
    width: 60px;
}
.home-menu[data-v-179273e6] {
    height: 100%;
    background: white;
    position: relative;
    transition: width .2s 
cubic-bezier(.34, .69, .1, 1);
    border-right: var(--color-border) solid 1px;
}
* {
    box-sizing: border-box;
}
用户代理样式表
div {
    display: block;
    unicode-bidi: isolate;
}

div.full-container:

.home-menu .full-container[data-v-179273e6] {
    height: 100%;
    display: flex;
    flex-flow: column;
}
* {
    box-sizing: border-box;
}
用户代理样式表
div {
    display: block;
    unicode-bidi: isolate;
}

arco-btn arco-btn-outline arco-btn-shape-square arco-btn-size-medium arco-btn-status-normal arco-btn-only-icon folder-panel:

element.style {
}
.home-menu .folder-panel[data-v-179273e6] {
    display: block;
    margin: 16px auto;
    color: var(--color-neutral-8);
    border-color: var(--color-neutral-3);
}
.arco-btn-size-medium.arco-btn-only-icon {
    width: 32px;
    height: 32px;
    padding: 0;
}
.arco-btn-outline, .arco-btn-outline[type=button], .arco-btn-outline[type=submit] {
    color: rgb(var(--primary-6));
    background-color: transparent;
    border: 1px solid rgb(var(--primary-6));
}
.arco-btn {
    line-height: normal;
}
.arco-btn-size-medium {
    height: 32px;
    padding: 0 15px;
    font-size: 14px;
    border-radius: var(--border-radius-small);
}
.arco-btn {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    font-weight: 400;
    line-height: 1.5715;
    white-space: nowrap;
    outline: none;
    cursor: pointer;
    transition: all .1s 
cubic-bezier(0, 0, 1, 1);
    -webkit-appearance: none;
    user-select: none;
}
button, [type=button], [type=reset], [type=submit] {
    -webkit-appearance: button;
}
button, select {
    text-transform: none;
}
button, input {
    overflow: visible;
}
button, input, optgroup, select, textarea {
    margin: 0;
    font-size: 100%;
    font-family: inherit;
    line-height: 1.15;
}
* {
    box-sizing: border-box;
}
用户代理样式表
button {
    appearance: auto;
    font-style: ;
    font-variant-ligatures: ;
    font-variant-caps: ;
    font-variant-numeric: ;
    font-variant-east-asian: ;
    font-variant-alternates: ;
    font-variant-position: ;
    font-variant-emoji: ;
    font-weight: ;
    font-stretch: ;
    font-size: ;
    font-family: ;
    font-optical-sizing: ;
    font-size-adjust: ;
    font-kerning: ;
    font-feature-settings: ;
    font-variation-settings: ;
    text-rendering: auto;
    color: buttontext;
    letter-spacing: normal;
    word-spacing: normal;
    line-height: normal;
    text-transform: none;
    text-indent: 0px;
    text-shadow: none;
    display: inline-block;
    text-align: center;
    cursor: default;
    box-sizing: border-box;
    background-color: buttonface;
    margin: 0em 0em 0em 0em;
    padding-block: 1px;
    padding-inline: 6px;
    border-width: 2px;
    border-style: outset;
    border-color: buttonborder;
    border-image: initial;
}

arco-btn-icon:

element.style {
}
.arco-btn.arco-btn-only-icon .arco-btn-icon {
    display: flex;
    justify-content: center;
}
* {
    box-sizing: border-box;
}

arco-icon arco-icon-drive-file:
element.style {
}
.arco-btn-size-medium svg {
    vertical-align: -2px;
}
.arco-icon {
    display: inline-block;
    width: 1em;
    height: 1em;
    color: inherit;
    font-style: normal;
    vertical-align: -2px;
    outline: none;
    stroke: currentColor;
}
* {
    box-sizing: border-box;
}

arco-space arco-space-vertical arco-space-fill footer-panel:

element.style {
}
.home-menu .full-container .tree[data-v-179273e6], .home-menu .full-container .footer-panel[data-v-179273e6] {
    padding: 16px;
}
.arco-space-fill {
    display: flex;
}
.arco-space-vertical {
    flex-direction: column;
}
.arco-space {
    display: inline-flex;
}
* {
    box-sizing: border-box;
}
用户代理样式表
div {
    display: block;
    unicode-bidi: isolate;
}

arco-space-item:
element.style {
    margin-bottom: 16px;
}
* {
    box-sizing: border-box;
}
用户代理样式表
div {
    display: block;
    unicode-bidi: isolate;
}

arco-btn arco-btn-outline arco-btn-shape-square arco-btn-size-medium arco-btn-status-normal arco-btn-only-icon del-btn-panel:
.home-menu .del-btn-panel[data-v-179273e6] {
    display: block;
    color: var(--color-neutral-8);
    border-color: var(--color-neutral-3);
}
.arco-btn-size-medium.arco-btn-only-icon {
    width: 32px;
    height: 32px;
    padding: 0;
}
.arco-btn-outline, .arco-btn-outline[type=button], .arco-btn-outline[type=submit] {
    color: rgb(var(--primary-6));
    background-color: transparent;
    border: 1px solid rgb(var(--primary-6));
}
.arco-btn {
    line-height: normal;
}
.arco-btn-size-medium {
    height: 32px;
    padding: 0 15px;
    font-size: 14px;
    border-radius: var(--border-radius-small);
}
.arco-btn {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    font-weight: 400;
    line-height: 1.5715;
    white-space: nowrap;
    outline: none;
    cursor: pointer;
    transition: all .1s 
cubic-bezier(0, 0, 1, 1);
    -webkit-appearance: none;
    user-select: none;
}
button, [type=button], [type=reset], [type=submit] {
    -webkit-appearance: button;
}
button, select {
    text-transform: none;
}
button, input {
    overflow: visible;
}
button, input, optgroup, select, textarea {
    margin: 0;
    font-size: 100%;
    font-family: inherit;
    line-height: 1.15;
}
* {
    box-sizing: border-box;
}
用户代理样式表
button {
    appearance: auto;
    font-style: ;
    font-variant-ligatures: ;
    font-variant-caps: ;
    font-variant-numeric: ;
    font-variant-east-asian: ;
    font-variant-alternates: ;
    font-variant-position: ;
    font-variant-emoji: ;
    font-weight: ;
    font-stretch: ;
    font-size: ;
    font-family: ;
    font-optical-sizing: ;
    font-size-adjust: ;
    font-kerning: ;
    font-feature-settings: ;
    font-variation-settings: ;
    text-rendering: auto;
    color: buttontext;
    letter-spacing: normal;
    word-spacing: normal;
    line-height: normal;
    text-transform: none;
    text-indent: 0px;
    text-shadow: none;
    display: inline-block;
    text-align: center;
    cursor: default;
    box-sizing: border-box;
    background-color: buttonface;
    margin: 0em 0em 0em 0em;
    padding-block: 1px;
    padding-inline: 6px;
    border-width: 2px;
    border-style: outset;
    border-color: buttonborder;
    border-image: initial;
}

arco-btn-icon:
element.style {
}
.arco-btn.arco-btn-only-icon .arco-btn-icon {
    display: flex;
    justify-content: center;
}

arco-icon arco-icon-delete:
element.style {
}
.arco-btn-size-medium svg {
    vertical-align: -2px;
}
.arco-icon {
    display: inline-block;
    width: 1em;
    height: 1em;
    color: inherit;
    font-style: normal;
    vertical-align: -2px;
    outline: none;
    stroke: currentColor;
}
* {
    box-sizing: border-box;
}
svg[属性样式] {
    fill: none;
    stroke: currentcolor;
    stroke-width: 4;
    stroke-linecap: butt;
    stroke-linejoin: miter;
}
用户代理样式表
svg:not(:root) {
    overflow-clip-margin: content-box;
    overflow: hidden;
}

arco-space-item:
element.style {
    margin-bottom: 16px;
}
* {
    box-sizing: border-box;
}
用户代理样式表
div {
    display: block;
    unicode-bidi: isolate;
}


div.circle:
element.style {
    background: conic-gradient(rgb(var(--arcoblue-6)) 0% 49.550585854798555%, rgb(var(--arcoblue-2)) 49.550585854798555% 100%);
}
.circle[data-v-179273e6] {
    width: 30px;
    aspect-ratio: 1;
    border-radius: 50%;
    background: conic-gradient(rgb(var(--arcoblue-6)) 0% 30%, rgb(var(--arcoblue-2)) 30% 100%);
    overflow: hidden;
    display: flex;
    justify-content: center;
    align-items: center;
}
* {
    box-sizing: border-box;
}
用户代理样式表
div {
    display: block;
    unicode-bidi: isolate;
}

div.percentage:
element.style {
}
.percentage[data-v-179273e6] {
    box-sizing: content-box;
    background: white;
    height: 60%;
    width: 60%;
    border-radius: 50%;
}
* {
    box-sizing: border-box;
}
用户代理样式表
div {
    display: block;
    unicode-bidi: isolate;
}

div.arco-space-item:
element.style {
    margin-bottom: 16px;
}
* {
    box-sizing: border-box;
}
用户代理样式表
div {
    display: block;
    unicode-bidi: isolate;
}

arco-btn arco-btn-secondary arco-btn-shape-square arco-btn-size-medium arco-btn-status-normal arco-btn-only-icon:

element.style {
}
.arco-btn-size-medium.arco-btn-only-icon {
    width: 32px;
    height: 32px;
    padding: 0;
}
.arco-btn-secondary, .arco-btn-secondary[type=button], .arco-btn-secondary[type=submit] {
    color: var(--color-text-2);
    background-color: var(--color-secondary);
    border: 1px solid transparent;
}
.arco-btn {
    line-height: normal;
}
.arco-btn-size-medium {
    height: 32px;
    padding: 0 15px;
    font-size: 14px;
    border-radius: var(--border-radius-small);
}
.arco-btn {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    font-weight: 400;
    line-height: 1.5715;
    white-space: nowrap;
    outline: none;
    cursor: pointer;
    transition: all .1s 
cubic-bezier(0, 0, 1, 1);
    -webkit-appearance: none;
    user-select: none;
}
button, [type=button], [type=reset], [type=submit] {
    -webkit-appearance: button;
}
button, select {
    text-transform: none;
}
button, input {
    overflow: visible;
}
button, input, optgroup, select, textarea {
    margin: 0;
    font-size: 100%;
    font-family: inherit;
    line-height: 1.15;
}
* {
    box-sizing: border-box;
}
用户代理样式表
button {
    appearance: auto;
    font-style: ;
    font-variant-ligatures: ;
    font-variant-caps: ;
    font-variant-numeric: ;
    font-variant-east-asian: ;
    font-variant-alternates: ;
    font-variant-position: ;
    font-variant-emoji: ;
    font-weight: ;
    font-stretch: ;
    font-size: ;
    font-family: ;
    font-optical-sizing: ;
    font-size-adjust: ;
    font-kerning: ;
    font-feature-settings: ;
    font-variation-settings: ;
    text-rendering: auto;
    color: buttontext;
    letter-spacing: normal;
    word-spacing: normal;
    line-height: normal;
    text-transform: none;
    text-indent: 0px;
    text-shadow: none;
    display: inline-block;
    text-align: center;
    cursor: default;
    box-sizing: border-box;
    background-color: buttonface;
    margin: 0em 0em 0em 0em;
    padding-block: 1px;
    padding-inline: 6px;
    border-width: 2px;
    border-style: outset;
    border-color: buttonborder;
    border-image: initial;
}

arco-btn-icon:
element.style {
}
.arco-btn.arco-btn-only-icon .arco-btn-icon {
    display: flex;
    justify-content: center;
}
* {
    box-sizing: border-box;
}
.arco-btn-secondary, .arco-btn-secondary[type=button], .arco-btn-secondary[type=submit] {
    color: var(--color-text-2);
    background-color: var(--color-secondary);
    border: 1px solid transparent;
}
.arco-btn {
    line-height: normal;
}
.arco-btn-size-medium {
    height: 32px;
    padding: 0 15px;
    font-size: 14px;
    border-radius: var(--border-radius-small);
}
.arco-btn {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    font-weight: 400;
    line-height: 1.5715;
    white-space: nowrap;
    outline: none;
    cursor: pointer;
    transition: all .1s 
cubic-bezier(0, 0, 1, 1);
    -webkit-appearance: none;
    user-select: none;
}
button, select {
    text-transform: none;
}
button, input, optgroup, select, textarea {
    margin: 0;
    font-size: 100%;
    font-family: inherit;
    line-height: 1.15;
}
用户代理样式表
button {
    font-style: ;
    font-variant-ligatures: ;
    font-variant-caps: ;
    font-variant-numeric: ;
    font-variant-east-asian: ;
    font-variant-alternates: ;
    font-variant-position: ;
    font-variant-emoji: ;
    font-weight: ;
    font-stretch: ;
    font-size: ;
    font-family: ;
    font-optical-sizing: ;
    font-size-adjust: ;
    font-kerning: ;
    font-feature-settings: ;
    font-variation-settings: ;
    text-rendering: auto;
    color: buttontext;
    letter-spacing: normal;
    word-spacing: normal;
    line-height: normal;
    text-transform: none;
    text-indent: 0px;
    text-shadow: none;
    text-align: center;
    cursor: default;
}

arco-icon arco-icon-menu-unfold:
element.style {
}
.arco-btn-size-medium svg {
    vertical-align: -2px;
}
.arco-icon {
    display: inline-block;
    width: 1em;
    height: 1em;
    color: inherit;
    font-style: normal;
    vertical-align: -2px;
    outline: none;
    stroke: currentColor;
}
* {
    box-sizing: border-box;
}
svg[属性样式] {
    fill: none;
    stroke: currentcolor;
    stroke-width: 4;
    stroke-linecap: butt;
    stroke-linejoin: miter;
}
用户代理样式表
svg:not(:root) {
    overflow-clip-margin: content-box;
    overflow: hidden;
}

div.right-side:
element.style {
}
.container .right-side[data-v-9cf76d12] {
    flex: 1;
    height: 100%;
    overflow: auto;
}
* {
    box-sizing: border-box;
}
用户代理样式表
div {
    display: block;
    unicode-bidi: isolate;
}

input 样式：
element.style {
}
button, input {
    overflow: visible;
}
button, input, optgroup, select, textarea {
    margin: 0;
    font-size: 100%;
    font-family: inherit;
    line-height: 1.15;
}
* {
    box-sizing: border-box;
}
用户代理样式表
input:not([type="image" i], [type="range" i], [type="checkbox" i], [type="radio" i]) {
    overflow-clip-margin: 0px !important;
    overflow: clip !important;
}
用户代理样式表
input[type="file" i] {
    appearance: none;
    background-color: initial;
    cursor: default;
    align-items: baseline;
    color: inherit;
    text-align: start !important;
    text-overflow: ellipsis !important;
    padding: initial;
    border: initial;
    white-space: pre;
}
用户代理样式表
input {
    font-style: ;
    font-variant-ligatures: ;
    font-variant-caps: ;
    font-variant-numeric: ;
    font-variant-east-asian: ;
    font-variant-alternates: ;
    font-variant-position: ;
    font-variant-emoji: ;
    font-weight: ;
    font-stretch: ;
    font-size: ;
    font-family: ;
    font-optical-sizing: ;
    font-size-adjust: ;
    font-kerning: ;
    font-feature-settings: ;
    font-variation-settings: ;
    text-rendering: auto;
    color: fieldtext;
    letter-spacing: normal;
    word-spacing: normal;
    line-height: normal;
    text-transform: none;
    text-indent: 0px;
    text-shadow: none;
    display: inline-block;
    text-align: start;
    appearance: auto;
    -webkit-rtl-ordering: logical;
    cursor: text;
    background-color: field;
    margin: 0em 0em 0em 0em;
    padding: 1px 0px;
    border-width: 2px;
    border-style: inset;
    border-color: light-dark(rgb(118, 118, 118), rgb(133, 133, 133));
    border-image: initial;
    padding-block: 1px;
    padding-inline: 2px;
}

content-container：
.content-container[data-v-0adf5654] {
    display: flex;
    flex-direction: column;
    gap: 10px;
    height: 100%;
    width: 100%;
    padding: 10px 16px;
}
* {
    box-sizing: border-box;
}
用户代理样式表
div {
    display: block;
    unicode-bidi: isolate;
}

arco-breadcrumb container-breadcrumb：
.container-breadcrumb[data-v-94139190] {
    overflow: hidden;
}
.arco-breadcrumb {
    display: inline-flex;
    align-items: center;
    color: var(--color-text-2);
    font-size: 14px;
}
* {
    box-sizing: border-box;
}
用户代理样式表
div {
    display: block;
    unicode-bidi: isolate;
}

arco-breadcrumb-item arco-breadcrumb-item-with-dropdown：
element.style {
    cursor: pointer;
}
.container-breadcrumb[data-v-94139190] .arco-breadcrumb-item:last-child {
    color: rgb(var(--gray-8));
}
.container-breadcrumb[data-v-94139190] .arco-breadcrumb-item {
    color: rgb(var(--gray-6));
}
.arco-breadcrumb-item:last-child {
    color: var(--color-text-1);
    font-weight: 500;
}
.arco-breadcrumb-item-with-dropdown {
    cursor: pointer;
}
.arco-breadcrumb-item {
    display: inline-block;
    padding: 0 4px;
    color: var(--color-text-2);
    line-height: 24px;
    vertical-align: middle;
}
* {
    box-sizing: border-box;
}
用户代理样式表
div {
    display: block;
    unicode-bidi: isolate;
}

arco-space arco-space-horizontal arco-space-align-center：
element.style {
}
.arco-space-align-center {
    align-items: center;
}
.arco-space {
    display: inline-flex;
}
* {
    box-sizing: border-box;
}
用户代理样式表
div {
    display: block;
    unicode-bidi: isolate;
}

arco-space-item：
element.style {
    margin-right: 8px;
}
.arco-space-horizontal .arco-space-item {
    display: flex;
    align-items: center;
}
* {
    box-sizing: border-box;
}
用户代理样式表
div {
    display: block;
    unicode-bidi: isolate;
}

arco-icon arco-icon-home：
lement.style {
}
.arco-icon {
    display: inline-block;
    width: 1em;
    height: 1em;
    color: inherit;
    font-style: normal;
    vertical-align: -2px;
    outline: none;
    stroke: currentColor;
}
* {
    box-sizing: border-box;
}
svg[属性样式] {
    fill: none;
    stroke: currentcolor;
    stroke-width: 4;
    stroke-linecap: butt;
    stroke-linejoin: miter;
}
用户代理样式表
svg:not(:root) {
    overflow-clip-margin: content-box;
    overflow: hidden;
}

arco-space-item：
element.style {
}
.arco-space-horizontal .arco-space-item {
    display: flex;
    align-items: center;
}
* {
    box-sizing: border-box;
}
用户代理样式表
div {
    display: block;
    unicode-bidi: isolate;
}

span.arco-breadcrumb-item-dropdown-icon:
element.style {
}
.arco-breadcrumb-item-dropdown-icon {
    margin-left: 4px;
    color: var(--color-text-2);
    font-size: 12px;
}
* {
    box-sizing: border-box;
}

svg.arco-icon arco-icon-down:
element.style {
}
.arco-icon {
    display: inline-block;
    width: 1em;
    height: 1em;
    color: inherit;
    font-style: normal;
    vertical-align: -2px;
    outline: none;
    stroke: currentColor;
}
* {
    box-sizing: border-box;
}

div.action-panel:
element.style {
}
.content-container .action-panel[data-v-0adf5654] {
    display: flex;
    justify-content: space-between;
    align-items: center;
}
* {
    box-sizing: border-box;
}
用户代理样式表
div {
    display: block;
    unicode-bidi: isolate;
}
div.arco-space arco-space-horizontal arco-space-align-center:
element.style {
}
.arco-space-align-center {
    align-items: center;
}
.arco-space {
    display: inline-flex;
}
* {
    box-sizing: border-box;
}
用户代理样式表
div {
    display: block;
    unicode-bidi: isolate;
}

div.arco-space-item:
element.style {
    margin-right: 8px;
}
.arco-space-horizontal .arco-space-item {
    display: flex;
    align-items: center;
}
* {
    box-sizing: border-box;
}
用户代理样式表
div {
    display: block;
    unicode-bidi: isolate;
}

button.arco-btn arco-btn-primary arco-btn-shape-round arco-btn-size-medium arco-btn-status-normal:
element.style {
}
.arco-btn-size-medium.arco-btn-shape-round {
    border-radius: 16px;
}
.arco-btn-primary, .arco-btn-primary[type=button], .arco-btn-primary[type=submit] {
    color: #fff;
    background-color: rgb(var(--primary-6));
    border: 1px solid transparent;
}
.arco-btn {
    line-height: normal;
}
.arco-btn-size-medium {
    height: 32px;
    padding: 0 15px;
    font-size: 14px;
    border-radius: var(--border-radius-small);
}
.arco-btn {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    font-weight: 400;
    line-height: 1.5715;
    white-space: nowrap;
    outline: none;
    cursor: pointer;
    transition: all .1s 
cubic-bezier(0, 0, 1, 1);
    -webkit-appearance: none;
    user-select: none;
}
button, [type=button], [type=reset], [type=submit] {
    -webkit-appearance: button;
}
button, select {
    text-transform: none;
}
button, input {
    overflow: visible;
}
button, input, optgroup, select, textarea {
    margin: 0;
    font-size: 100%;
    font-family: inherit;
    line-height: 1.15;
}
* {
    box-sizing: border-box;
}
用户代理样式表
button {
    appearance: auto;
    font-style: ;
    font-variant-ligatures: ;
    font-variant-caps: ;
    font-variant-numeric: ;
    font-variant-east-asian: ;
    font-variant-alternates: ;
    font-variant-position: ;
    font-variant-emoji: ;
    font-weight: ;
    font-stretch: ;
    font-size: ;
    font-family: ;
    font-optical-sizing: ;
    font-size-adjust: ;
    font-kerning: ;
    font-feature-settings: ;
    font-variation-settings: ;
    text-rendering: auto;
    color: buttontext;
    letter-spacing: normal;
    word-spacing: normal;
    line-height: normal;
    text-transform: none;
    text-indent: 0px;
    text-shadow: none;
    display: inline-block;
    text-align: center;
    cursor: default;
    box-sizing: border-box;
    background-color: buttonface;
    margin: 0em 0em 0em 0em;
    padding-block: 1px;
    padding-inline: 6px;
    border-width: 2px;
    border-style: outset;
    border-color: buttonborder;
    border-image: initial;
}

span.arco-btn-icon:
element.style {
}
.arco-btn-size-medium:not(.arco-btn-only-icon) .arco-btn-icon {
    margin-right: 8px;
}
* {
    box-sizing: border-box;
}

svg.arco-icon arco-icon-upload:
element.style {
}
.arco-btn-size-medium svg {
    vertical-align: -2px;
}
.arco-icon {
    display: inline-block;
    width: 1em;
    height: 1em;
    color: inherit;
    font-style: normal;
    vertical-align: -2px;
    outline: none;
    stroke: currentColor;
}
* {
    box-sizing: border-box;
}
svg[属性样式] {
    fill: none;
    stroke: currentcolor;
    stroke-width: 4;
    stroke-linecap: butt;
    stroke-linejoin: miter;
}
用户代理样式表
svg:not(:root) {
    overflow-clip-margin: content-box;
    overflow: hidden;
}

div.arco-space-item:
element.style {
}
.arco-space-horizontal .arco-space-item {
    display: flex;
    align-items: center;
}
* {
    box-sizing: border-box;
}
用户代理样式表
div {
    display: block;
    unicode-bidi: isolate;
}

button.arco-btn arco-btn-outline arco-btn-shape-round arco-btn-size-medium arco-btn-status-normal:
element.style {
}
.arco-btn-size-medium.arco-btn-shape-round {
    border-radius: 16px;
}
.arco-btn-outline, .arco-btn-outline[type=button], .arco-btn-outline[type=submit] {
    color: rgb(var(--primary-6));
    background-color: transparent;
    border: 1px solid rgb(var(--primary-6));
}
.arco-btn {
    line-height: normal;
}
.arco-btn-size-medium {
    height: 32px;
    padding: 0 15px;
    font-size: 14px;
    border-radius: var(--border-radius-small);
}
.arco-btn {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    font-weight: 400;
    line-height: 1.5715;
    white-space: nowrap;
    outline: none;
    cursor: pointer;
    transition: all .1s 
cubic-bezier(0, 0, 1, 1);
    -webkit-appearance: none;
    user-select: none;
}
button, [type=button], [type=reset], [type=submit] {
    -webkit-appearance: button;
}
button, select {
    text-transform: none;
}
button, input {
    overflow: visible;
}
button, input, optgroup, select, textarea {
    margin: 0;
    font-size: 100%;
    font-family: inherit;
    line-height: 1.15;
}
* {
    box-sizing: border-box;
}
用户代理样式表
button {
    appearance: auto;
    font-style: ;
    font-variant-ligatures: ;
    font-variant-caps: ;
    font-variant-numeric: ;
    font-variant-east-asian: ;
    font-variant-alternates: ;
    font-variant-position: ;
    font-variant-emoji: ;
    font-weight: ;
    font-stretch: ;
    font-size: ;
    font-family: ;
    font-optical-sizing: ;
    font-size-adjust: ;
    font-kerning: ;
    font-feature-settings: ;
    font-variation-settings: ;
    text-rendering: auto;
    color: buttontext;
    letter-spacing: normal;
    word-spacing: normal;
    line-height: normal;
    text-transform: none;
    text-indent: 0px;
    text-shadow: none;
    display: inline-block;
    text-align: center;
    cursor: default;
    box-sizing: border-box;
    background-color: buttonface;
    margin: 0em 0em 0em 0em;
    padding-block: 1px;
    padding-inline: 6px;
    border-width: 2px;
    border-style: outset;
    border-color: buttonborder;
    border-image: initial;
}


span.arco-btn-icon:
element.style {
}
.arco-btn-size-medium:not(.arco-btn-only-icon) .arco-btn-icon {
    margin-right: 8px;
}
* {
    box-sizing: border-box;
}

svg.arco-icon arco-icon-plus:
element.style {
}
.arco-btn-size-medium svg {
    vertical-align: -2px;
}
.arco-icon {
    display: inline-block;
    width: 1em;
    height: 1em;
    color: inherit;
    font-style: normal;
    vertical-align: -2px;
    outline: none;
    stroke: currentColor;
}
* {
    box-sizing: border-box;
}
svg[属性样式] {
    fill: none;
    stroke: currentcolor;
    stroke-width: 4;
    stroke-linecap: butt;
    stroke-linejoin: miter;
}
用户代理样式表
svg:not(:root) {
    overflow-clip-margin: content-box;
    overflow: hidden;
}

div.arco-space arco-space-horizontal arco-space-align-center:
.arco-space-align-center {
    align-items: center;
}
.arco-space {
    display: inline-flex;
}
* {
    box-sizing: border-box;
}
用户代理样式表
div {
    display: block;
    unicode-bidi: isolate;
}

div.arco-space-item:
element.style {
    margin-right: 8px;
}
.arco-space-horizontal .arco-space-item {
    display: flex;
    align-items: center;
}
* {
    box-sizing: border-box;
}
用户代理样式表
div {
    display: block;
    unicode-bidi: isolate;
}

button.arco-btn arco-btn-text arco-btn-shape-square arco-btn-size-medium arco-btn-status-normal arco-btn-only-icon:
element.style {
}
.arco-btn-size-medium.arco-btn-only-icon {
    width: 32px;
    height: 32px;
    padding: 0;
}
.arco-btn-text, .arco-btn-text[type=button], .arco-btn-text[type=submit] {
    color: rgb(var(--primary-6));
    background-color: transparent;
    border: 1px solid transparent;
}
.arco-btn {
    line-height: normal;
}
.arco-btn-size-medium {
    height: 32px;
    padding: 0 15px;
    font-size: 14px;
    border-radius: var(--border-radius-small);
}
.arco-btn {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    font-weight: 400;
    line-height: 1.5715;
    white-space: nowrap;
    outline: none;
    cursor: pointer;
    transition: all .1s 
cubic-bezier(0, 0, 1, 1);
    -webkit-appearance: none;
    user-select: none;
}
button, [type=button], [type=reset], [type=submit] {
    -webkit-appearance: button;
}
button, select {
    text-transform: none;
}
button, input {
    overflow: visible;
}
button, input, optgroup, select, textarea {
    margin: 0;
    font-size: 100%;
    font-family: inherit;
    line-height: 1.15;
}
* {
    box-sizing: border-box;
}
用户代理样式表
button {
    appearance: auto;
    font-style: ;
    font-variant-ligatures: ;
    font-variant-caps: ;
    font-variant-numeric: ;
    font-variant-east-asian: ;
    font-variant-alternates: ;
    font-variant-position: ;
    font-variant-emoji: ;
    font-weight: ;
    font-stretch: ;
    font-size: ;
    font-family: ;
    font-optical-sizing: ;
    font-size-adjust: ;
    font-kerning: ;
    font-feature-settings: ;
    font-variation-settings: ;
    text-rendering: auto;
    color: buttontext;
    letter-spacing: normal;
    word-spacing: normal;
    line-height: normal;
    text-transform: none;
    text-indent: 0px;
    text-shadow: none;
    display: inline-block;
    text-align: center;
    cursor: default;
    box-sizing: border-box;
    background-color: buttonface;
    margin: 0em 0em 0em 0em;
    padding-block: 1px;
    padding-inline: 6px;
    border-width: 2px;
    border-style: outset;
    border-color: buttonborder;
    border-image: initial;
}

span.arco-btn-icon:
element.style {
}
.arco-btn.arco-btn-only-icon .arco-btn-icon {
    display: flex;
    justify-content: center;
}
* {
    box-sizing: border-box;
}

svg.arco-icon arco-icon-refresh:
element.style {
}
.arco-btn-size-medium svg {
    vertical-align: -2px;
}
.arco-icon {
    display: inline-block;
    width: 1em;
    height: 1em;
    color: inherit;
    font-style: normal;
    vertical-align: -2px;
    outline: none;
    stroke: currentColor;
}
* {
    box-sizing: border-box;
}
svg[属性样式] {
    fill: none;
    stroke: currentcolor;
    stroke-width: 4;
    stroke-linecap: butt;
    stroke-linejoin: miter;
}
用户代理样式表
svg:not(:root) {
    overflow-clip-margin: content-box;
    overflow: hidden;
}

div.arco-space-item:
.arco-space-horizontal .arco-space-item {
    display: flex;
    align-items: center;
}
* {
    box-sizing: border-box;
}
用户代理样式表
div {
    display: block;
    unicode-bidi: isolate;
}

span.arco-btn-icon:
element.style {
}
.arco-btn.arco-btn-only-icon .arco-btn-icon {
    display: flex;
    justify-content: center;
}
* {
    box-sizing: border-box;
}

svg.arco-icon arco-icon-delete:
element.style {
}
.arco-btn-size-medium svg {
    vertical-align: -2px;
}
.arco-icon {
    display: inline-block;
    width: 1em;
    height: 1em;
    color: inherit;
    font-style: normal;
    vertical-align: -2px;
    outline: none;
    stroke: currentColor;
}
* {
    box-sizing: border-box;
}
svg[属性样式] {
    fill: none;
    stroke: currentcolor;
    stroke-width: 4;
    stroke-linecap: butt;
    stroke-linejoin: miter;
}
用户代理样式表
svg:not(:root) {
    overflow-clip-margin: content-box;
    overflow: hidden;
}

span.arco-input-wrapper arco-input-search:
.arco-input-wrapper {
    display: inline-flex;
    box-sizing: border-box;
    width: 100%;
    padding-right: 12px;
    padding-left: 12px;
    color: var(--color-text-1);
    font-size: 14px;
    background-color: var(--color-fill-2);
    border: 1px solid transparent;
    border-radius: var(--border-radius-small);
    cursor: text;
    transition: color .1s 
cubic-bezier(0, 0, 1, 1), border-color .1s 
cubic-bezier(0, 0, 1, 1), background-color .1s 
cubic-bezier(0, 0, 1, 1);
}
* {
    box-sizing: border-box;
}

input.arco-input arco-input-size-large:
element.style {
}
.arco-input-wrapper .arco-input.arco-input-size-large {
    padding-top: 6px;
    padding-bottom: 6px;
    font-size: 14px;
    line-height: 1.5715;
}
.arco-input-wrapper .arco-input {
    width: 100%;
    padding-right: 0;
    padding-left: 0;
    color: inherit;
    line-height: 1.5715;
    background: none;
    border: none;
    border-radius: 0;
    outline: none;
    cursor: inherit;
    -webkit-appearance: none;
    -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
}
button, input {
    overflow: visible;
}
button, input, optgroup, select, textarea {
    margin: 0;
    font-size: 100%;
    font-family: inherit;
    line-height: 1.15;
}
* {
    box-sizing: border-box;
}
用户代理样式表
input:not([type="image" i], [type="range" i], [type="checkbox" i], [type="radio" i]) {
    overflow-clip-margin: 0px !important;
    overflow: clip !important;
}
用户代理样式表
input[type="text" i] {
    padding-block: 1px;
    padding-inline: 2px;
}
用户代理样式表
input:not([type="file" i], [type="image" i], [type="checkbox" i], [type="radio" i]) {
}
用户代理样式表
input {
    font-style: ;
    font-variant-ligatures: ;
    font-variant-caps: ;
    font-variant-numeric: ;
    font-variant-east-asian: ;
    font-variant-alternates: ;
    font-variant-position: ;
    font-variant-emoji: ;
    font-weight: ;
    font-stretch: ;
    font-size: ;
    font-family: ;
    font-optical-sizing: ;
    font-size-adjust: ;
    font-kerning: ;
    font-feature-settings: ;
    font-variation-settings: ;
    text-rendering: auto;
    color: fieldtext;
    letter-spacing: normal;
    word-spacing: normal;
    line-height: normal;
    text-transform: none;
    text-indent: 0px;
    text-shadow: none;
    display: inline-block;
    text-align: start;
    appearance: auto;
    -webkit-rtl-ordering: logical;
    cursor: text;
    background-color: field;
    margin: 0em 0em 0em 0em;
    padding: 1px 0px;
    border-width: 2px;
    border-style: inset;
    border-color: light-dark(rgb(118, 118, 118), rgb(133, 133, 133));
    border-image: initial;
    padding-block: 1px;
    padding-inline: 2px;
}

span.arco-input-suffix:
.arco-input-search .arco-input-suffix {
    color: var(--color-text-2);
    font-size: 14px;
}
.arco-input-wrapper .arco-input-suffix {
    padding-left: 12px;
    color: var(--color-text-2);
}
.arco-input-wrapper .arco-input-prefix, .arco-input-wrapper .arco-input-suffix {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    white-space: nowrap;
    user-select: none;
}
* {
    box-sizing: border-box;
}


span.arco-input-word-limit:
.arco-input-wrapper .arco-input-word-limit {
    color: var(--color-text-3);
    font-size: 12px;
}
* {
    box-sizing: border-box;
}

span.arco-icon-hover:
.arco-icon-hover {
    position: relative;
    display: inline-block;
    cursor: pointer;
    line-height: 12px;
}

svg.arco-icon arco-icon-search:
.arco-icon-hover .arco-icon {
    position: relative;
}
.arco-icon {
    display: inline-block;
    width: 1em;
    height: 1em;
    color: inherit;
    font-style: normal;
    vertical-align: -2px;
    outline: none;
    stroke: currentColor;
}
* {
    box-sizing: border-box;
}
svg[属性样式] {
    fill: none;
    stroke: currentcolor;
    stroke-width: 4;
    stroke-linecap: butt;
    stroke-linejoin: miter;
}
用户代理样式表
svg:not(:root) {
    overflow-clip-margin: content-box;
    overflow: hidden;
}

