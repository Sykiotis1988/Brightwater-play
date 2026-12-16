(()=>{var Rt=(i,e)=>()=>(i&&(e=i(i=0)),e);function Un(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]).toLowerCase()}function Ht(i,e,t){return Math.max(e,Math.min(t,i))}function Qh(i,e){return(i%e+e)%e}function I0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function P0(i,e,t){return i!==e?(t-i)/(e-i):0}function fo(i,e,t){return(1-t)*i+t*e}function L0(i,e,t,n){return fo(i,e,1-Math.exp(-t*n))}function D0(i,e=1){return e-Math.abs(Qh(i,e*2)-e)}function U0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function N0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function O0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function F0(i,e){return i+Math.random()*(e-i)}function B0(i){return i*(.5-Math.random())}function k0(i){i!==void 0&&(Ad=i);let e=Ad+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function H0(i){return i*uo}function z0(i){return i*Er}function G0(i){return(i&i-1)===0&&i!==0}function V0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function W0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function X0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*p,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*p,a*l);break;case"ZYZ":i.set(c*p,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function gt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function sp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function _o(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function q0(){let i=_o("canvas");return i.style.display="block",i}function co(i){i in Rd||(Rd[i]=!0,console.warn(i))}function Y0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function $0(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Z0(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Oc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?eh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Bc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){xs.fromArray(i,r);let a=s.x*Math.abs(xs.x)+s.y*Math.abs(xs.y)+s.z*Math.abs(xs.z),c=e.dot(xs),l=t.dot(xs),h=n.dot(xs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}function Jc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function ag(i,e,t,n,s,r,o,a){let c;if(e.side===fn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===si,a),c===null)return null;ra.copy(a),ra.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ra);return l<t.near||l>t.far?null:{distance:l,point:ra.clone(),object:i}}function oa(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,ta),i.getVertexPosition(c,na),i.getVertexPosition(l,ia);let h=ag(i,e,t,n,ta,na,ia,Xd);if(h){let u=new P;Zi.getBarycoord(Xd,ta,na,ia,u),s&&(h.uv=Zi.getInterpolatedAttribute(s,a,c,l,u,new Me)),r&&(h.uv1=Zi.getInterpolatedAttribute(r,a,c,l,u,new Me)),o&&(h.normal=Zi.getInterpolatedAttribute(o,a,c,l,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new P,materialIndex:0};Zi.getNormal(ta,na,ia,d.normal),h.face=d,h.barycoord=u}return h}function Sr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function sn(i){let e={};for(let t=0;t<i.length;t++){let n=Sr(i[t]);for(let s in n)e[s]=n[s]}return e}function cg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function op(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}function ap(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function pg(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],y=u[f];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++d,u[d]=y)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let y=u[f];i.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}function Zx(i,e,t,n,s,r,o){let a=new Re(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function p(_){let b=_.isScene===!0?_.background:null;return b&&b.isTexture&&(b=(_.backgroundBlurriness>0?t:e).get(b)),b}function y(_){let b=!1,v=p(_);v===null?m(a,c):v&&v.isColor&&(m(v,1),b=!0);let N=i.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,o):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,b){let v=p(b);v&&(v.isCubeTexture||v.mapping===oc)?(h===void 0&&(h=new $e(new je(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:Sr(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ms.copy(b.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($x.makeRotationFromEuler(Ms)),h.material.toneMapped=rt.getTransfer(v.colorSpace)!==_t,(u!==v||d!==v.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new $e(new qt(2,2),new mn({name:"BackgroundMaterial",uniforms:Sr(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=rt.getTransfer(v.colorSpace)!==_t,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,b){_.getRGB(ca,op(i)),n.buffers.color.setClear(ca.r,ca.g,ca.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(_,b=1){a.set(_),c=b,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,m(a,c)},render:y,addToRenderList:g}}function Kx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(w,U,F,H,K){let J=!1,j=u(H,F,U);r!==j&&(r=j,l(r.object)),J=f(w,H,F,K),J&&p(w,H,F,K),K!==null&&e.update(K,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,v(w,U,F,H),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function u(w,U,F){let H=F.wireframe===!0,K=n[w.id];K===void 0&&(K={},n[w.id]=K);let J=K[U.id];J===void 0&&(J={},K[U.id]=J);let j=J[H];return j===void 0&&(j=d(c()),J[H]=j),j}function d(w){let U=[],F=[],H=[];for(let K=0;K<t;K++)U[K]=0,F[K]=0,H[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:F,attributeDivisors:H,object:w,attributes:{},index:null}}function f(w,U,F,H){let K=r.attributes,J=U.attributes,j=0,ae=F.getAttributes();for(let W in ae)if(ae[W].location>=0){let M=K[W],B=J[W];if(B===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(B=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(B=w.instanceColor)),M===void 0||M.attribute!==B||B&&M.data!==B.data)return!0;j++}return r.attributesNum!==j||r.index!==H}function p(w,U,F,H){let K={},J=U.attributes,j=0,ae=F.getAttributes();for(let W in ae)if(ae[W].location>=0){let M=J[W];M===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(M=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(M=w.instanceColor));let B={};B.attribute=M,M&&M.data&&(B.data=M.data),K[W]=B,j++}r.attributes=K,r.attributesNum=j,r.index=H}function y(){let w=r.newAttributes;for(let U=0,F=w.length;U<F;U++)w[U]=0}function g(w){m(w,0)}function m(w,U){let F=r.newAttributes,H=r.enabledAttributes,K=r.attributeDivisors;F[w]=1,H[w]===0&&(i.enableVertexAttribArray(w),H[w]=1),K[w]!==U&&(i.vertexAttribDivisor(w,U),K[w]=U)}function _(){let w=r.newAttributes,U=r.enabledAttributes;for(let F=0,H=U.length;F<H;F++)U[F]!==w[F]&&(i.disableVertexAttribArray(F),U[F]=0)}function b(w,U,F,H,K,J,j){j===!0?i.vertexAttribIPointer(w,U,F,K,J):i.vertexAttribPointer(w,U,F,H,K,J)}function v(w,U,F,H){y();let K=H.attributes,J=F.getAttributes(),j=U.defaultAttributeValues;for(let ae in J){let W=J[ae];if(W.location>=0){let x=K[ae];if(x===void 0&&(ae==="instanceMatrix"&&w.instanceMatrix&&(x=w.instanceMatrix),ae==="instanceColor"&&w.instanceColor&&(x=w.instanceColor)),x!==void 0){let M=x.normalized,B=x.itemSize,te=e.get(x);if(te===void 0)continue;let we=te.buffer,Y=te.type,ne=te.bytesPerElement,ge=Y===i.INT||Y===i.UNSIGNED_INT||x.gpuType===Wh;if(x.isInterleavedBufferAttribute){let de=x.data,Ie=de.stride,Ue=x.offset;if(de.isInstancedInterleavedBuffer){for(let z=0;z<W.locationSize;z++)m(W.location+z,de.meshPerAttribute);w.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let z=0;z<W.locationSize;z++)g(W.location+z);i.bindBuffer(i.ARRAY_BUFFER,we);for(let z=0;z<W.locationSize;z++)b(W.location+z,B/W.locationSize,Y,M,Ie*ne,(Ue+B/W.locationSize*z)*ne,ge)}else{if(x.isInstancedBufferAttribute){for(let de=0;de<W.locationSize;de++)m(W.location+de,x.meshPerAttribute);w.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=x.meshPerAttribute*x.count)}else for(let de=0;de<W.locationSize;de++)g(W.location+de);i.bindBuffer(i.ARRAY_BUFFER,we);for(let de=0;de<W.locationSize;de++)b(W.location+de,B/W.locationSize,Y,M,B*ne,B/W.locationSize*de*ne,ge)}}else if(j!==void 0){let M=j[ae];if(M!==void 0)switch(M.length){case 2:i.vertexAttrib2fv(W.location,M);break;case 3:i.vertexAttrib3fv(W.location,M);break;case 4:i.vertexAttrib4fv(W.location,M);break;default:i.vertexAttrib1fv(W.location,M)}}}}_()}function N(){D();for(let w in n){let U=n[w];for(let F in U){let H=U[F];for(let K in H)h(H[K].object),delete H[K];delete U[F]}delete n[w]}}function C(w){if(n[w.id]===void 0)return;let U=n[w.id];for(let F in U){let H=U[F];for(let K in H)h(H[K].object),delete H[K];delete U[F]}delete n[w.id]}function L(w){for(let U in n){let F=n[U];if(F[w.id]===void 0)continue;let H=F[w.id];for(let K in H)h(H[K].object),delete H[K];delete F[w.id]}}function D(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:E,dispose:N,releaseStatesOfGeometry:C,releaseStatesOfProgram:L,initAttributes:y,enableAttribute:g,disableUnusedAttributes:_}}function Jx(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<l.length;p++)o(l[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let p=0;for(let y=0;y<u;y++)p+=h[y]*d[y];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function jx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(L){return!(L!==Dn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let D=L===Uo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Si&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Yn&&!D)}function c(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=p>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:N,maxSamples:C}}function Qx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Mi,a=new Ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let _=r?0:n,b=_*4,v=m.clippingState||null;c.value=v,v=h(p,d,b,f);for(let N=0;N!==b;++N)v[N]=t[N];m.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=c.value,p!==!0||g===null){let m=f+y*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,v=f;b!==y;++b,v+=4)o.copy(u[b]).applyMatrix4(_,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function e_(i){let e=new WeakMap;function t(o,a){return a===Sl?o.mapping=xr:a===Tl&&(o.mapping=_r),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Sl||a===Tl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new sh(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}function t_(i){let e=[],t=[],n=[],s=i,r=i-ur+1+$d.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-ur?c=$d[o-i+ur-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,y=3,g=2,m=1,_=new Float32Array(y*p*f),b=new Float32Array(g*p*f),v=new Float32Array(m*p*f);for(let C=0;C<f;C++){let L=C%3*2/3-1,D=C>2?0:-1,E=[L,D,0,L+2/3,D,0,L+2/3,D+1,0,L,D,0,L+2/3,D+1,0,L,D+1,0];_.set(E,y*p*C),b.set(d,g*p*C);let w=[C,C,C,C,C,C];v.set(w,m*p*C)}let N=new Ut;N.setAttribute("position",new yt(_,y)),N.setAttribute("uv",new yt(b,g)),N.setAttribute("faceIndex",new yt(v,m)),e.push(N),s>ur&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Jd(i,e,t){let n=new Ai(i,e,t);return n.texture.mapping=oc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function la(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function n_(i,e,t){let n=new Float32Array(Ss),s=new P(0,1,0);return new mn({name:"SphericalGaussianBlur",defines:{n:Ss,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:eu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function jd(){return new mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:eu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Qd(){return new mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:eu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function eu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function i_(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Sl||c===Tl,h=c===xr||c===_r;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Fa(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Fa(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function s_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&co("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function r_(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let p in d.attributes)e.remove(d.attributes[p]);for(let p in d.morphAttributes){let y=d.morphAttributes[p];for(let g=0,m=y.length;g<m;g++)e.remove(y[g])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let p in f){let y=f[p];for(let g=0,m=y.length;g<m;g++)e.update(y[g],i.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,p=u.attributes.position,y=0;if(f!==null){let _=f.array;y=f.version;for(let b=0,v=_.length;b<v;b+=3){let N=_[b+0],C=_[b+1],L=_[b+2];d.push(N,C,C,L,L,N)}}else if(p!==void 0){let _=p.array;y=p.version;for(let b=0,v=_.length/3-1;b<v;b+=3){let N=b+0,C=b+1,L=b+2;d.push(N,C,C,L,L,N)}}else return;let g=new(sp(d)?Ua:Da)(d,1);g.version=y;let m=r.get(u);m&&e.remove(m),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function o_(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,d*o,p),t.update(f,n,p))}function h(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];t.update(g,n,1)}function u(d,f,p,y){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)l(d[m]/o,f[m],y[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,y,0,p);let m=0;for(let _=0;_<p;_++)m+=f[_]*y[_];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function a_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function c_(i,e,t){let n=new WeakMap,s=new dt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let E=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),y===!0&&(b=3);let v=a.attributes.position.count*b,N=1;v>e.maxTextureSize&&(N=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let C=new Float32Array(v*N*4*u),L=new La(C,v,N,u);L.type=Yn,L.needsUpdate=!0;let D=b*4;for(let w=0;w<u;w++){let U=g[w],F=m[w],H=_[w],K=v*N*4*w;for(let J=0;J<U.count;J++){let j=J*D;f===!0&&(s.fromBufferAttribute(U,J),C[K+j+0]=s.x,C[K+j+1]=s.y,C[K+j+2]=s.z,C[K+j+3]=0),p===!0&&(s.fromBufferAttribute(F,J),C[K+j+4]=s.x,C[K+j+5]=s.y,C[K+j+6]=s.z,C[K+j+7]=0),y===!0&&(s.fromBufferAttribute(H,J),C[K+j+8]=s.x,C[K+j+9]=s.y,C[K+j+10]=s.z,C[K+j+11]=H.itemSize===4?s.w:1)}}d={count:u,texture:L,size:new Me(v,N)},n.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let p=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function l_(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}function Nr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=tf[s];if(r===void 0&&(r=new Float32Array(s),tf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function lc(i,e){let t=nf[e];t===void 0&&(t=new Int32Array(e),nf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function h_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function u_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2fv(this.addr,e),Gt(t,e)}}function d_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;i.uniform3fv(this.addr,e),Gt(t,e)}}function f_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4fv(this.addr,e),Gt(t,e)}}function p_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(zt(t,n))return;of.set(n),i.uniformMatrix2fv(this.addr,!1,of),Gt(t,n)}}function m_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(zt(t,n))return;rf.set(n),i.uniformMatrix3fv(this.addr,!1,rf),Gt(t,n)}}function g_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(zt(t,n))return;sf.set(n),i.uniformMatrix4fv(this.addr,!1,sf),Gt(t,n)}}function y_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function x_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2iv(this.addr,e),Gt(t,e)}}function __(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3iv(this.addr,e),Gt(t,e)}}function v_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4iv(this.addr,e),Gt(t,e)}}function M_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function b_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2uiv(this.addr,e),Gt(t,e)}}function w_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3uiv(this.addr,e),Gt(t,e)}}function E_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4uiv(this.addr,e),Gt(t,e)}}function S_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ef.compareFunction=ip,r=ef):r=cp,t.setTexture2D(e||r,s)}function T_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||hp,s)}function A_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||up,s)}function R_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||lp,s)}function C_(i){switch(i){case 5126:return h_;case 35664:return u_;case 35665:return d_;case 35666:return f_;case 35674:return p_;case 35675:return m_;case 35676:return g_;case 5124:case 35670:return y_;case 35667:case 35671:return x_;case 35668:case 35672:return __;case 35669:case 35673:return v_;case 5125:return M_;case 36294:return b_;case 36295:return w_;case 36296:return E_;case 35678:case 36198:case 36298:case 36306:case 35682:return S_;case 35679:case 36299:case 36307:return T_;case 35680:case 36300:case 36308:case 36293:return A_;case 36289:case 36303:case 36311:case 36292:return R_}}function I_(i,e){i.uniform1fv(this.addr,e)}function P_(i,e){let t=Nr(e,this.size,2);i.uniform2fv(this.addr,t)}function L_(i,e){let t=Nr(e,this.size,3);i.uniform3fv(this.addr,t)}function D_(i,e){let t=Nr(e,this.size,4);i.uniform4fv(this.addr,t)}function U_(i,e){let t=Nr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function N_(i,e){let t=Nr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function O_(i,e){let t=Nr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function F_(i,e){i.uniform1iv(this.addr,e)}function B_(i,e){i.uniform2iv(this.addr,e)}function k_(i,e){i.uniform3iv(this.addr,e)}function H_(i,e){i.uniform4iv(this.addr,e)}function z_(i,e){i.uniform1uiv(this.addr,e)}function G_(i,e){i.uniform2uiv(this.addr,e)}function V_(i,e){i.uniform3uiv(this.addr,e)}function W_(i,e){i.uniform4uiv(this.addr,e)}function X_(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||cp,r[o])}function q_(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||hp,r[o])}function Y_(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||up,r[o])}function $_(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||lp,r[o])}function Z_(i){switch(i){case 5126:return I_;case 35664:return P_;case 35665:return L_;case 35666:return D_;case 35674:return U_;case 35675:return N_;case 35676:return O_;case 5124:case 35670:return F_;case 35667:case 35671:return B_;case 35668:case 35672:return k_;case 35669:case 35673:return H_;case 5125:return z_;case 36294:return G_;case 36295:return V_;case 36296:return W_;case 35678:case 36198:case 36298:case 36306:case 35682:return X_;case 35679:case 36299:case 36307:return q_;case 35680:case 36300:case 36308:case 36293:return Y_;case 36289:case 36303:case 36311:case 36292:return $_}}function af(i,e){i.seq.push(e),i.map[e.id]=e}function K_(i,e,t){let n=i.name,s=n.length;for(ol.lastIndex=0;;){let r=ol.exec(n),o=ol.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){af(t,l===void 0?new rh(a,i,e):new oh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new ah(a),af(t,u)),t=u}}}function cf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function Q_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function ev(i){rt._getMatrix(lf,rt.workingColorSpace,i);let e=`mat3( ${lf.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(i)){case cc:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function hf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Q_(i.getShaderSource(e),o)}else return s}function tv(i,e){let t=ev(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function nv(i,e){let t;switch(e){case l0:t="Linear";break;case h0:t="Reinhard";break;case u0:t="Cineon";break;case Gh:t="ACESFilmic";break;case f0:t="AgX";break;case p0:t="Neutral";break;case d0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function iv(){rt.getLuminanceCoefficients(ha);let i=ha.x.toFixed(4),e=ha.y.toFixed(4),t=ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lo).join(`
`)}function rv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ov(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function lo(i){return i!==""}function uf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function df(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function ch(i){return i.replace(av,lv)}function lv(i,e){let t=tt[e];if(t===void 0){let n=cv.get(e);if(n!==void 0)t=tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ch(t)}function ff(i){return i.replace(hv,uv)}function uv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function dv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Xf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Hh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===vi&&(e="SHADOWMAP_TYPE_VSM"),e}function fv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case xr:case _r:e="ENVMAP_TYPE_CUBE";break;case oc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function pv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case _r:e="ENVMAP_MODE_REFRACTION";break}return e}function mv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case zh:e="ENVMAP_BLENDING_MULTIPLY";break;case a0:e="ENVMAP_BLENDING_MIX";break;case c0:e="ENVMAP_BLENDING_ADD";break}return e}function gv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function yv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=dv(t),l=fv(t),h=pv(t),u=mv(t),d=gv(t),f=sv(t),p=rv(r),y=s.createProgram(),g,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(lo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(lo).join(`
`),m.length>0&&(m+=`
`)):(g=[pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lo).join(`
`),m=[pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ji?"#define TONE_MAPPING":"",t.toneMapping!==ji?tt.tonemapping_pars_fragment:"",t.toneMapping!==ji?nv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,tv("linearToOutputTexel",t.outputColorSpace),iv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(lo).join(`
`)),o=ch(o),o=uf(o,t),o=df(o,t),a=ch(a),a=uf(a,t),a=df(a,t),o=ff(o),a=ff(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Td?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Td?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=_+g+o,v=_+m+a,N=cf(s,s.VERTEX_SHADER,b),C=cf(s,s.FRAGMENT_SHADER,v);s.attachShader(y,N),s.attachShader(y,C),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function L(U){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(y).trim(),H=s.getShaderInfoLog(N).trim(),K=s.getShaderInfoLog(C).trim(),J=!0,j=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,N,C);else{let ae=hf(s,N,"vertex"),W=hf(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+F+`
`+ae+`
`+W)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(H===""||K==="")&&(j=!1);j&&(U.diagnostics={runnable:J,programLog:F,vertexShader:{log:H,prefix:g},fragmentShader:{log:K,prefix:m}})}s.deleteShader(N),s.deleteShader(C),D=new gr(s,y),E=ov(s,y)}let D;this.getUniforms=function(){return D===void 0&&L(this),D};let E;this.getAttributes=function(){return E===void 0&&L(this),E};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(y,J_)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=j_++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=N,this.fragmentShader=C,this}function _v(i,e,t,n,s,r,o){let a=new vo,c=new lh,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(E){return l.add(E),E===0?"uv":`uv${E}`}function g(E,w,U,F,H){let K=F.fog,J=H.geometry,j=E.isMeshStandardMaterial?F.environment:null,ae=(E.isMeshStandardMaterial?t:e).get(E.envMap||j),W=ae&&ae.mapping===oc?ae.image.height:null,x=p[E.type];E.precision!==null&&(f=s.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));let M=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,B=M!==void 0?M.length:0,te=0;J.morphAttributes.position!==void 0&&(te=1),J.morphAttributes.normal!==void 0&&(te=2),J.morphAttributes.color!==void 0&&(te=3);let we,Y,ne,ge;if(x){let mt=ni[x];we=mt.vertexShader,Y=mt.fragmentShader}else we=E.vertexShader,Y=E.fragmentShader,c.update(E),ne=c.getVertexShaderID(E),ge=c.getFragmentShaderID(E);let de=i.getRenderTarget(),Ie=i.state.buffers.depth.getReversed(),Ue=H.isInstancedMesh===!0,z=H.isBatchedMesh===!0,le=!!E.map,G=!!E.matcap,$=!!ae,I=!!E.aoMap,Ee=!!E.lightMap,fe=!!E.bumpMap,ve=!!E.normalMap,ye=!!E.displacementMap,me=!!E.emissiveMap,Ae=!!E.metalnessMap,R=!!E.roughnessMap,S=E.anisotropy>0,T=E.clearcoat>0,V=E.dispersion>0,k=E.iridescence>0,O=E.sheen>0,ie=E.transmission>0,se=S&&!!E.anisotropyMap,he=T&&!!E.clearcoatMap,Q=T&&!!E.clearcoatNormalMap,ee=T&&!!E.clearcoatRoughnessMap,pe=k&&!!E.iridescenceMap,xe=k&&!!E.iridescenceThicknessMap,be=O&&!!E.sheenColorMap,ue=O&&!!E.sheenRoughnessMap,Te=!!E.specularMap,Be=!!E.specularColorMap,ot=!!E.specularIntensityMap,X=ie&&!!E.transmissionMap,De=ie&&!!E.thicknessMap,ce=!!E.gradientMap,_e=!!E.alphaMap,Fe=E.alphaTest>0,Ne=!!E.alphaHash,Qe=!!E.extensions,Nt=ji;E.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(Nt=i.toneMapping);let $t={shaderID:x,shaderType:E.type,shaderName:E.name,vertexShader:we,fragmentShader:Y,defines:E.defines,customVertexShaderID:ne,customFragmentShaderID:ge,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:z,batchingColor:z&&H._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&H.instanceColor!==null,instancingMorph:Ue&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Qt,alphaToCoverage:!!E.alphaToCoverage,map:le,matcap:G,envMap:$,envMapMode:$&&ae.mapping,envMapCubeUVHeight:W,aoMap:I,lightMap:Ee,bumpMap:fe,normalMap:ve,displacementMap:d&&ye,emissiveMap:me,normalMapObjectSpace:ve&&E.normalMapType===b0,normalMapTangentSpace:ve&&E.normalMapType===jh,metalnessMap:Ae,roughnessMap:R,anisotropy:S,anisotropyMap:se,clearcoat:T,clearcoatMap:he,clearcoatNormalMap:Q,clearcoatRoughnessMap:ee,dispersion:V,iridescence:k,iridescenceMap:pe,iridescenceThicknessMap:xe,sheen:O,sheenColorMap:be,sheenRoughnessMap:ue,specularMap:Te,specularColorMap:Be,specularIntensityMap:ot,transmission:ie,transmissionMap:X,thicknessMap:De,gradientMap:ce,opaque:E.transparent===!1&&E.blending===fr&&E.alphaToCoverage===!1,alphaMap:_e,alphaTest:Fe,alphaHash:Ne,combine:E.combine,mapUv:le&&y(E.map.channel),aoMapUv:I&&y(E.aoMap.channel),lightMapUv:Ee&&y(E.lightMap.channel),bumpMapUv:fe&&y(E.bumpMap.channel),normalMapUv:ve&&y(E.normalMap.channel),displacementMapUv:ye&&y(E.displacementMap.channel),emissiveMapUv:me&&y(E.emissiveMap.channel),metalnessMapUv:Ae&&y(E.metalnessMap.channel),roughnessMapUv:R&&y(E.roughnessMap.channel),anisotropyMapUv:se&&y(E.anisotropyMap.channel),clearcoatMapUv:he&&y(E.clearcoatMap.channel),clearcoatNormalMapUv:Q&&y(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&y(E.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&y(E.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&y(E.iridescenceThicknessMap.channel),sheenColorMapUv:be&&y(E.sheenColorMap.channel),sheenRoughnessMapUv:ue&&y(E.sheenRoughnessMap.channel),specularMapUv:Te&&y(E.specularMap.channel),specularColorMapUv:Be&&y(E.specularColorMap.channel),specularIntensityMapUv:ot&&y(E.specularIntensityMap.channel),transmissionMapUv:X&&y(E.transmissionMap.channel),thicknessMapUv:De&&y(E.thicknessMap.channel),alphaMapUv:_e&&y(E.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(ve||S),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!J.attributes.uv&&(le||_e),fog:!!K,useFog:E.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ie,skinning:H.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:te,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Nt,decodeVideoTexture:le&&E.map.isVideoTexture===!0&&rt.getTransfer(E.map.colorSpace)===_t,decodeVideoTextureEmissive:me&&E.emissiveMap.isVideoTexture===!0&&rt.getTransfer(E.emissiveMap.colorSpace)===_t,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===bt,flipSided:E.side===fn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Qe&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&E.extensions.multiDraw===!0||z)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return $t.vertexUv1s=l.has(1),$t.vertexUv2s=l.has(2),$t.vertexUv3s=l.has(3),l.clear(),$t}function m(E){let w=[];if(E.shaderID?w.push(E.shaderID):(w.push(E.customVertexShaderID),w.push(E.customFragmentShaderID)),E.defines!==void 0)for(let U in E.defines)w.push(U),w.push(E.defines[U]);return E.isRawShaderMaterial===!1&&(_(w,E),b(w,E),w.push(i.outputColorSpace)),w.push(E.customProgramCacheKey),w.join()}function _(E,w){E.push(w.precision),E.push(w.outputColorSpace),E.push(w.envMapMode),E.push(w.envMapCubeUVHeight),E.push(w.mapUv),E.push(w.alphaMapUv),E.push(w.lightMapUv),E.push(w.aoMapUv),E.push(w.bumpMapUv),E.push(w.normalMapUv),E.push(w.displacementMapUv),E.push(w.emissiveMapUv),E.push(w.metalnessMapUv),E.push(w.roughnessMapUv),E.push(w.anisotropyMapUv),E.push(w.clearcoatMapUv),E.push(w.clearcoatNormalMapUv),E.push(w.clearcoatRoughnessMapUv),E.push(w.iridescenceMapUv),E.push(w.iridescenceThicknessMapUv),E.push(w.sheenColorMapUv),E.push(w.sheenRoughnessMapUv),E.push(w.specularMapUv),E.push(w.specularColorMapUv),E.push(w.specularIntensityMapUv),E.push(w.transmissionMapUv),E.push(w.thicknessMapUv),E.push(w.combine),E.push(w.fogExp2),E.push(w.sizeAttenuation),E.push(w.morphTargetsCount),E.push(w.morphAttributeCount),E.push(w.numDirLights),E.push(w.numPointLights),E.push(w.numSpotLights),E.push(w.numSpotLightMaps),E.push(w.numHemiLights),E.push(w.numRectAreaLights),E.push(w.numDirLightShadows),E.push(w.numPointLightShadows),E.push(w.numSpotLightShadows),E.push(w.numSpotLightShadowsWithMaps),E.push(w.numLightProbes),E.push(w.shadowMapType),E.push(w.toneMapping),E.push(w.numClippingPlanes),E.push(w.numClipIntersection),E.push(w.depthPacking)}function b(E,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),E.push(a.mask)}function v(E){let w=p[E.type],U;if(w){let F=ni[w];U=lg.clone(F.uniforms)}else U=E.uniforms;return U}function N(E,w){let U;for(let F=0,H=h.length;F<H;F++){let K=h[F];if(K.cacheKey===w){U=K,++U.usedTimes;break}}return U===void 0&&(U=new yv(i,w,E,r),h.push(U)),U}function C(E){if(--E.usedTimes===0){let w=h.indexOf(E);h[w]=h[h.length-1],h.pop(),E.destroy()}}function L(E){c.remove(E)}function D(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:N,releaseProgram:C,releaseShaderCache:L,programs:h,dispose:D}}function vv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Mv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function mf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function gf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,p,y,g){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:y,group:g},i[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=y,m.group=g),e++,m}function a(u,d,f,p,y,g){let m=o(u,d,f,p,y,g);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):t.push(m)}function c(u,d,f,p,y,g){let m=o(u,d,f,p,y,g);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function l(u,d){t.length>1&&t.sort(u||Mv),n.length>1&&n.sort(d||mf),s.length>1&&s.sort(d||mf)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function bv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new gf,i.set(n,[o])):s>=r.length?(o=new gf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function wv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Re};break;case"SpotLight":t={position:new P,direction:new P,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function Ev(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function Tv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Av(i){let e=new wv,t=Ev(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let s=new P,r=new Xe,o=new Xe;function a(l){let h=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,p=0,y=0,g=0,m=0,_=0,b=0,v=0,N=0,C=0,L=0;l.sort(Tv);for(let E=0,w=l.length;E<w;E++){let U=l[E],F=U.color,H=U.intensity,K=U.distance,J=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=F.r*H,u+=F.g*H,d+=F.b*H;else if(U.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(U.sh.coefficients[j],H);L++}else if(U.isDirectionalLight){let j=e.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let ae=U.shadow,W=t.get(U);W.shadowIntensity=ae.intensity,W.shadowBias=ae.bias,W.shadowNormalBias=ae.normalBias,W.shadowRadius=ae.radius,W.shadowMapSize=ae.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=J,n.directionalShadowMatrix[f]=U.shadow.matrix,_++}n.directional[f]=j,f++}else if(U.isSpotLight){let j=e.get(U);j.position.setFromMatrixPosition(U.matrixWorld),j.color.copy(F).multiplyScalar(H),j.distance=K,j.coneCos=Math.cos(U.angle),j.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),j.decay=U.decay,n.spot[y]=j;let ae=U.shadow;if(U.map&&(n.spotLightMap[N]=U.map,N++,ae.updateMatrices(U),U.castShadow&&C++),n.spotLightMatrix[y]=ae.matrix,U.castShadow){let W=t.get(U);W.shadowIntensity=ae.intensity,W.shadowBias=ae.bias,W.shadowNormalBias=ae.normalBias,W.shadowRadius=ae.radius,W.shadowMapSize=ae.mapSize,n.spotShadow[y]=W,n.spotShadowMap[y]=J,v++}y++}else if(U.isRectAreaLight){let j=e.get(U);j.color.copy(F).multiplyScalar(H),j.halfWidth.set(U.width*.5,0,0),j.halfHeight.set(0,U.height*.5,0),n.rectArea[g]=j,g++}else if(U.isPointLight){let j=e.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),j.distance=U.distance,j.decay=U.decay,U.castShadow){let ae=U.shadow,W=t.get(U);W.shadowIntensity=ae.intensity,W.shadowBias=ae.bias,W.shadowNormalBias=ae.normalBias,W.shadowRadius=ae.radius,W.shadowMapSize=ae.mapSize,W.shadowCameraNear=ae.camera.near,W.shadowCameraFar=ae.camera.far,n.pointShadow[p]=W,n.pointShadowMap[p]=J,n.pointShadowMatrix[p]=U.shadow.matrix,b++}n.point[p]=j,p++}else if(U.isHemisphereLight){let j=e.get(U);j.skyColor.copy(U.color).multiplyScalar(H),j.groundColor.copy(U.groundColor).multiplyScalar(H),n.hemi[m]=j,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let D=n.hash;(D.directionalLength!==f||D.pointLength!==p||D.spotLength!==y||D.rectAreaLength!==g||D.hemiLength!==m||D.numDirectionalShadows!==_||D.numPointShadows!==b||D.numSpotShadows!==v||D.numSpotMaps!==N||D.numLightProbes!==L)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+N-C,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=L,D.directionalLength=f,D.pointLength=p,D.spotLength=y,D.rectAreaLength=g,D.hemiLength=m,D.numDirectionalShadows=_,D.numPointShadows=b,D.numSpotShadows=v,D.numSpotMaps=N,D.numLightProbes=L,n.version=Sv++)}function c(l,h){let u=0,d=0,f=0,p=0,y=0,g=h.matrixWorldInverse;for(let m=0,_=l.length;m<_;m++){let b=l[m];if(b.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(b.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(b.isRectAreaLight){let v=n.rectArea[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(b.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let v=n.hemi[y];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(g),y++}}}return{setup:a,setupView:c,state:n}}function yf(i){let e=new Av(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Rv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new yf(i),e.set(s,[a])):r>=o.length?(a=new yf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function Pv(i,e,t){let n=new Mo,s=new Me,r=new Me,o=new dt,a=new uh({depthPacking:M0}),c=new dh,l={},h=t.maxTextureSize,u={[si]:fn,[fn]:si,[bt]:bt},d=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:Cv,fragmentShader:Iv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ut;p.setAttribute("position",new yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new $e(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xf;let m=this.type;this.render=function(C,L,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;let E=i.getRenderTarget(),w=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Ji),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let H=m!==vi&&this.type===vi,K=m===vi&&this.type!==vi;for(let J=0,j=C.length;J<j;J++){let ae=C[J],W=ae.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",ae,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let x=W.getFrameExtents();if(s.multiply(x),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/x.x),s.x=r.x*x.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/x.y),s.y=r.y*x.y,W.mapSize.y=r.y)),W.map===null||H===!0||K===!0){let B=this.type!==vi?{minFilter:Jt,magFilter:Jt}:{};W.map!==null&&W.map.dispose(),W.map=new Ai(s.x,s.y,B),W.map.texture.name=ae.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let M=W.getViewportCount();for(let B=0;B<M;B++){let te=W.getViewport(B);o.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),F.viewport(o),W.updateMatrices(ae,B),n=W.getFrustum(),v(L,D,W.camera,ae,this.type)}W.isPointLightShadow!==!0&&this.type===vi&&_(W,D),W.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(E,w,U)};function _(C,L){let D=e.update(y);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Ai(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(L,null,D,d,y,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(L,null,D,f,y,null)}function b(C,L,D,E){let w=null,U=D.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(U!==void 0)w=U;else if(w=D.isPointLight===!0?c:a,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let F=w.uuid,H=L.uuid,K=l[F];K===void 0&&(K={},l[F]=K);let J=K[H];J===void 0&&(J=w.clone(),K[H]=J,L.addEventListener("dispose",N)),w=J}if(w.visible=L.visible,w.wireframe=L.wireframe,E===vi?w.side=L.shadowSide!==null?L.shadowSide:L.side:w.side=L.shadowSide!==null?L.shadowSide:u[L.side],w.alphaMap=L.alphaMap,w.alphaTest=L.alphaTest,w.map=L.map,w.clipShadows=L.clipShadows,w.clippingPlanes=L.clippingPlanes,w.clipIntersection=L.clipIntersection,w.displacementMap=L.displacementMap,w.displacementScale=L.displacementScale,w.displacementBias=L.displacementBias,w.wireframeLinewidth=L.wireframeLinewidth,w.linewidth=L.linewidth,D.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let F=i.properties.get(w);F.light=D}return w}function v(C,L,D,E,w){if(C.visible===!1)return;if(C.layers.test(L.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&w===vi)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,C.matrixWorld);let H=e.update(C),K=C.material;if(Array.isArray(K)){let J=H.groups;for(let j=0,ae=J.length;j<ae;j++){let W=J[j],x=K[W.materialIndex];if(x&&x.visible){let M=b(C,x,E,w);C.onBeforeShadow(i,C,L,D,H,M,W),i.renderBufferDirect(D,null,H,M,C,W),C.onAfterShadow(i,C,L,D,H,M,W)}}}else if(K.visible){let J=b(C,K,E,w);C.onBeforeShadow(i,C,L,D,H,J,null),i.renderBufferDirect(D,null,H,J,C,null),C.onAfterShadow(i,C,L,D,H,J,null)}}let F=C.children;for(let H=0,K=F.length;H<K;H++)v(F[H],L,D,E,w)}function N(C){C.target.removeEventListener("dispose",N);for(let D in l){let E=l[D],w=C.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}function Dv(i,e){function t(){let X=!1,De=new dt,ce=null,_e=new dt(0,0,0,0);return{setMask:function(Fe){ce!==Fe&&!X&&(i.colorMask(Fe,Fe,Fe,Fe),ce=Fe)},setLocked:function(Fe){X=Fe},setClear:function(Fe,Ne,Qe,Nt,$t){$t===!0&&(Fe*=Nt,Ne*=Nt,Qe*=Nt),De.set(Fe,Ne,Qe,Nt),_e.equals(De)===!1&&(i.clearColor(Fe,Ne,Qe,Nt),_e.copy(De))},reset:function(){X=!1,ce=null,_e.set(-1,0,0,0)}}}function n(){let X=!1,De=!1,ce=null,_e=null,Fe=null;return{setReversed:function(Ne){if(De!==Ne){let Qe=e.get("EXT_clip_control");De?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT);let Nt=Fe;Fe=null,this.setClear(Nt)}De=Ne},getReversed:function(){return De},setTest:function(Ne){Ne?de(i.DEPTH_TEST):Ie(i.DEPTH_TEST)},setMask:function(Ne){ce!==Ne&&!X&&(i.depthMask(Ne),ce=Ne)},setFunc:function(Ne){if(De&&(Ne=Lv[Ne]),_e!==Ne){switch(Ne){case xl:i.depthFunc(i.NEVER);break;case _l:i.depthFunc(i.ALWAYS);break;case vl:i.depthFunc(i.LESS);break;case yr:i.depthFunc(i.LEQUAL);break;case Ml:i.depthFunc(i.EQUAL);break;case bl:i.depthFunc(i.GEQUAL);break;case wl:i.depthFunc(i.GREATER);break;case El:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=Ne}},setLocked:function(Ne){X=Ne},setClear:function(Ne){Fe!==Ne&&(De&&(Ne=1-Ne),i.clearDepth(Ne),Fe=Ne)},reset:function(){X=!1,ce=null,_e=null,Fe=null,De=!1}}}function s(){let X=!1,De=null,ce=null,_e=null,Fe=null,Ne=null,Qe=null,Nt=null,$t=null;return{setTest:function(mt){X||(mt?de(i.STENCIL_TEST):Ie(i.STENCIL_TEST))},setMask:function(mt){De!==mt&&!X&&(i.stencilMask(mt),De=mt)},setFunc:function(mt,zn,di){(ce!==mt||_e!==zn||Fe!==di)&&(i.stencilFunc(mt,zn,di),ce=mt,_e=zn,Fe=di)},setOp:function(mt,zn,di){(Ne!==mt||Qe!==zn||Nt!==di)&&(i.stencilOp(mt,zn,di),Ne=mt,Qe=zn,Nt=di)},setLocked:function(mt){X=mt},setClear:function(mt){$t!==mt&&(i.clearStencil(mt),$t=mt)},reset:function(){X=!1,De=null,ce=null,_e=null,Fe=null,Ne=null,Qe=null,Nt=null,$t=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],p=null,y=!1,g=null,m=null,_=null,b=null,v=null,N=null,C=null,L=new Re(0,0,0),D=0,E=!1,w=null,U=null,F=null,H=null,K=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,ae=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(W)[1]),j=ae>=1):W.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),j=ae>=2);let x=null,M={},B=i.getParameter(i.SCISSOR_BOX),te=i.getParameter(i.VIEWPORT),we=new dt().fromArray(B),Y=new dt().fromArray(te);function ne(X,De,ce,_e){let Fe=new Uint8Array(4),Ne=i.createTexture();i.bindTexture(X,Ne),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qe=0;Qe<ce;Qe++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(De,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,Fe):i.texImage2D(De+Qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Fe);return Ne}let ge={};ge[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),ge[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ge[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),de(i.DEPTH_TEST),o.setFunc(yr),fe(!1),ve(vd),de(i.CULL_FACE),I(Ji);function de(X){h[X]!==!0&&(i.enable(X),h[X]=!0)}function Ie(X){h[X]!==!1&&(i.disable(X),h[X]=!1)}function Ue(X,De){return u[X]!==De?(i.bindFramebuffer(X,De),u[X]=De,X===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=De),X===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=De),!0):!1}function z(X,De){let ce=f,_e=!1;if(X){ce=d.get(De),ce===void 0&&(ce=[],d.set(De,ce));let Fe=X.textures;if(ce.length!==Fe.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let Ne=0,Qe=Fe.length;Ne<Qe;Ne++)ce[Ne]=i.COLOR_ATTACHMENT0+Ne;ce.length=Fe.length,_e=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,_e=!0);_e&&i.drawBuffers(ce)}function le(X){return p!==X?(i.useProgram(X),p=X,!0):!1}let G={[Es]:i.FUNC_ADD,[Wm]:i.FUNC_SUBTRACT,[Xm]:i.FUNC_REVERSE_SUBTRACT};G[qm]=i.MIN,G[Ym]=i.MAX;let $={[$m]:i.ZERO,[Zm]:i.ONE,[Km]:i.SRC_COLOR,[gl]:i.SRC_ALPHA,[n0]:i.SRC_ALPHA_SATURATE,[e0]:i.DST_COLOR,[jm]:i.DST_ALPHA,[Jm]:i.ONE_MINUS_SRC_COLOR,[yl]:i.ONE_MINUS_SRC_ALPHA,[t0]:i.ONE_MINUS_DST_COLOR,[Qm]:i.ONE_MINUS_DST_ALPHA,[i0]:i.CONSTANT_COLOR,[s0]:i.ONE_MINUS_CONSTANT_COLOR,[r0]:i.CONSTANT_ALPHA,[o0]:i.ONE_MINUS_CONSTANT_ALPHA};function I(X,De,ce,_e,Fe,Ne,Qe,Nt,$t,mt){if(X===Ji){y===!0&&(Ie(i.BLEND),y=!1);return}if(y===!1&&(de(i.BLEND),y=!0),X!==Vm){if(X!==g||mt!==E){if((m!==Es||v!==Es)&&(i.blendEquation(i.FUNC_ADD),m=Es,v=Es),mt)switch(X){case fr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Md:i.blendFunc(i.ONE,i.ONE);break;case bd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Md:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case bd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}_=null,b=null,N=null,C=null,L.set(0,0,0),D=0,g=X,E=mt}return}Fe=Fe||De,Ne=Ne||ce,Qe=Qe||_e,(De!==m||Fe!==v)&&(i.blendEquationSeparate(G[De],G[Fe]),m=De,v=Fe),(ce!==_||_e!==b||Ne!==N||Qe!==C)&&(i.blendFuncSeparate($[ce],$[_e],$[Ne],$[Qe]),_=ce,b=_e,N=Ne,C=Qe),(Nt.equals(L)===!1||$t!==D)&&(i.blendColor(Nt.r,Nt.g,Nt.b,$t),L.copy(Nt),D=$t),g=X,E=!1}function Ee(X,De){X.side===bt?Ie(i.CULL_FACE):de(i.CULL_FACE);let ce=X.side===fn;De&&(ce=!ce),fe(ce),X.blending===fr&&X.transparent===!1?I(Ji):I(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let _e=X.stencilWrite;a.setTest(_e),_e&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),me(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):Ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(X){w!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),w=X)}function ve(X){X!==zm?(de(i.CULL_FACE),X!==U&&(X===vd?i.cullFace(i.BACK):X===Gm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ie(i.CULL_FACE),U=X}function ye(X){X!==F&&(j&&i.lineWidth(X),F=X)}function me(X,De,ce){X?(de(i.POLYGON_OFFSET_FILL),(H!==De||K!==ce)&&(i.polygonOffset(De,ce),H=De,K=ce)):Ie(i.POLYGON_OFFSET_FILL)}function Ae(X){X?de(i.SCISSOR_TEST):Ie(i.SCISSOR_TEST)}function R(X){X===void 0&&(X=i.TEXTURE0+J-1),x!==X&&(i.activeTexture(X),x=X)}function S(X,De,ce){ce===void 0&&(x===null?ce=i.TEXTURE0+J-1:ce=x);let _e=M[ce];_e===void 0&&(_e={type:void 0,texture:void 0},M[ce]=_e),(_e.type!==X||_e.texture!==De)&&(x!==ce&&(i.activeTexture(ce),x=ce),i.bindTexture(X,De||ge[X]),_e.type=X,_e.texture=De)}function T(){let X=M[x];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function V(){try{i.compressedTexImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function k(){try{i.compressedTexImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function O(){try{i.texSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ie(){try{i.texSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function se(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function he(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Q(){try{i.texStorage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ee(){try{i.texStorage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function pe(){try{i.texImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function xe(){try{i.texImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function be(X){we.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),we.copy(X))}function ue(X){Y.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),Y.copy(X))}function Te(X,De){let ce=l.get(De);ce===void 0&&(ce=new WeakMap,l.set(De,ce));let _e=ce.get(X);_e===void 0&&(_e=i.getUniformBlockIndex(De,X.name),ce.set(X,_e))}function Be(X,De){let _e=l.get(De).get(X);c.get(De)!==_e&&(i.uniformBlockBinding(De,_e,X.__bindingPointIndex),c.set(De,_e))}function ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},x=null,M={},u={},d=new WeakMap,f=[],p=null,y=!1,g=null,m=null,_=null,b=null,v=null,N=null,C=null,L=new Re(0,0,0),D=0,E=!1,w=null,U=null,F=null,H=null,K=null,we.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:de,disable:Ie,bindFramebuffer:Ue,drawBuffers:z,useProgram:le,setBlending:I,setMaterial:Ee,setFlipSided:fe,setCullFace:ve,setLineWidth:ye,setPolygonOffset:me,setScissorTest:Ae,activeTexture:R,bindTexture:S,unbindTexture:T,compressedTexImage2D:V,compressedTexImage3D:k,texImage2D:pe,texImage3D:xe,updateUBOMapping:Te,uniformBlockBinding:Be,texStorage2D:Q,texStorage3D:ee,texSubImage2D:O,texSubImage3D:ie,compressedTexSubImage2D:se,compressedTexSubImage3D:he,scissor:be,viewport:ue,reset:ot}}function xf(i,e,t,n){let s=Uv(n);switch(t){case Kf:return i*e;case jf:return i*e;case Qf:return i*e*2;case Yh:return i*e/s.components*s.byteLength;case $h:return i*e/s.components*s.byteLength;case ep:return i*e*2/s.components*s.byteLength;case Zh:return i*e*2/s.components*s.byteLength;case Jf:return i*e*3/s.components*s.byteLength;case Dn:return i*e*4/s.components*s.byteLength;case Kh:return i*e*4/s.components*s.byteLength;case Ea:case Sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ta:case Aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rl:case Il:return Math.max(i,16)*Math.max(e,8)/4;case Al:case Cl:return Math.max(i,8)*Math.max(e,8)/2;case Pl:case Ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case zl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ql:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Yl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ra:case $l:case Zl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case tp:case Kl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Jl:case jl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Uv(i){switch(i){case Si:case Yf:return{byteLength:1,components:1};case xo:case $f:case Uo:return{byteLength:2,components:1};case Xh:case qh:return{byteLength:2,components:4};case Ts:case Wh:case Yn:return{byteLength:4,components:1};case Zf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Nv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Me,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,S){return f?new OffscreenCanvas(R,S):_o("canvas")}function y(R,S,T){let V=1,k=Ae(R);if((k.width>T||k.height>T)&&(V=T/Math.max(k.width,k.height)),V<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let O=Math.floor(V*k.width),ie=Math.floor(V*k.height);u===void 0&&(u=p(O,ie));let se=S?p(O,ie):u;return se.width=O,se.height=ie,se.getContext("2d").drawImage(R,0,0,O,ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+O+"x"+ie+")."),se}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),R;return R}function g(R){return R.generateMipmaps}function m(R){i.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(R,S,T,V,k=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let O=S;if(S===i.RED&&(T===i.FLOAT&&(O=i.R32F),T===i.HALF_FLOAT&&(O=i.R16F),T===i.UNSIGNED_BYTE&&(O=i.R8)),S===i.RED_INTEGER&&(T===i.UNSIGNED_BYTE&&(O=i.R8UI),T===i.UNSIGNED_SHORT&&(O=i.R16UI),T===i.UNSIGNED_INT&&(O=i.R32UI),T===i.BYTE&&(O=i.R8I),T===i.SHORT&&(O=i.R16I),T===i.INT&&(O=i.R32I)),S===i.RG&&(T===i.FLOAT&&(O=i.RG32F),T===i.HALF_FLOAT&&(O=i.RG16F),T===i.UNSIGNED_BYTE&&(O=i.RG8)),S===i.RG_INTEGER&&(T===i.UNSIGNED_BYTE&&(O=i.RG8UI),T===i.UNSIGNED_SHORT&&(O=i.RG16UI),T===i.UNSIGNED_INT&&(O=i.RG32UI),T===i.BYTE&&(O=i.RG8I),T===i.SHORT&&(O=i.RG16I),T===i.INT&&(O=i.RG32I)),S===i.RGB_INTEGER&&(T===i.UNSIGNED_BYTE&&(O=i.RGB8UI),T===i.UNSIGNED_SHORT&&(O=i.RGB16UI),T===i.UNSIGNED_INT&&(O=i.RGB32UI),T===i.BYTE&&(O=i.RGB8I),T===i.SHORT&&(O=i.RGB16I),T===i.INT&&(O=i.RGB32I)),S===i.RGBA_INTEGER&&(T===i.UNSIGNED_BYTE&&(O=i.RGBA8UI),T===i.UNSIGNED_SHORT&&(O=i.RGBA16UI),T===i.UNSIGNED_INT&&(O=i.RGBA32UI),T===i.BYTE&&(O=i.RGBA8I),T===i.SHORT&&(O=i.RGBA16I),T===i.INT&&(O=i.RGBA32I)),S===i.RGB&&T===i.UNSIGNED_INT_5_9_9_9_REV&&(O=i.RGB9_E5),S===i.RGBA){let ie=k?cc:rt.getTransfer(V);T===i.FLOAT&&(O=i.RGBA32F),T===i.HALF_FLOAT&&(O=i.RGBA16F),T===i.UNSIGNED_BYTE&&(O=ie===_t?i.SRGB8_ALPHA8:i.RGBA8),T===i.UNSIGNED_SHORT_4_4_4_4&&(O=i.RGBA4),T===i.UNSIGNED_SHORT_5_5_5_1&&(O=i.RGB5_A1)}return(O===i.R16F||O===i.R32F||O===i.RG16F||O===i.RG32F||O===i.RGBA16F||O===i.RGBA32F)&&e.get("EXT_color_buffer_float"),O}function v(R,S){let T;return R?S===null||S===Ts||S===vr?T=i.DEPTH24_STENCIL8:S===Yn?T=i.DEPTH32F_STENCIL8:S===xo&&(T=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ts||S===vr?T=i.DEPTH_COMPONENT24:S===Yn?T=i.DEPTH_COMPONENT32F:S===xo&&(T=i.DEPTH_COMPONENT16),T}function N(R,S){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Jt&&R.minFilter!==dn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function C(R){let S=R.target;S.removeEventListener("dispose",C),D(S),S.isVideoTexture&&h.delete(S)}function L(R){let S=R.target;S.removeEventListener("dispose",L),w(S)}function D(R){let S=n.get(R);if(S.__webglInit===void 0)return;let T=R.source,V=d.get(T);if(V){let k=V[S.__cacheKey];k.usedTimes--,k.usedTimes===0&&E(R),Object.keys(V).length===0&&d.delete(T)}n.remove(R)}function E(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let T=R.source,V=d.get(T);delete V[S.__cacheKey],o.memory.textures--}function w(R){let S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(S.__webglFramebuffer[V]))for(let k=0;k<S.__webglFramebuffer[V].length;k++)i.deleteFramebuffer(S.__webglFramebuffer[V][k]);else i.deleteFramebuffer(S.__webglFramebuffer[V]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[V])}else{if(Array.isArray(S.__webglFramebuffer))for(let V=0;V<S.__webglFramebuffer.length;V++)i.deleteFramebuffer(S.__webglFramebuffer[V]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let V=0;V<S.__webglColorRenderbuffer.length;V++)S.__webglColorRenderbuffer[V]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[V]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let T=R.textures;for(let V=0,k=T.length;V<k;V++){let O=n.get(T[V]);O.__webglTexture&&(i.deleteTexture(O.__webglTexture),o.memory.textures--),n.remove(T[V])}n.remove(R)}let U=0;function F(){U=0}function H(){let R=U;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),U+=1,R}function K(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function J(R,S){let T=n.get(R);if(R.isVideoTexture&&ye(R),R.isRenderTargetTexture===!1&&R.version>0&&T.__version!==R.version){let V=R.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(T,R,S);return}}t.bindTexture(i.TEXTURE_2D,T.__webglTexture,i.TEXTURE0+S)}function j(R,S){let T=n.get(R);if(R.version>0&&T.__version!==R.version){Y(T,R,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,T.__webglTexture,i.TEXTURE0+S)}function ae(R,S){let T=n.get(R);if(R.version>0&&T.__version!==R.version){Y(T,R,S);return}t.bindTexture(i.TEXTURE_3D,T.__webglTexture,i.TEXTURE0+S)}function W(R,S){let T=n.get(R);if(R.version>0&&T.__version!==R.version){ne(T,R,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+S)}let x={[rn]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[yo]:i.MIRRORED_REPEAT},M={[Jt]:i.NEAREST,[Vh]:i.NEAREST_MIPMAP_NEAREST,[cr]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[ho]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},B={[w0]:i.NEVER,[C0]:i.ALWAYS,[E0]:i.LESS,[ip]:i.LEQUAL,[S0]:i.EQUAL,[R0]:i.GEQUAL,[T0]:i.GREATER,[A0]:i.NOTEQUAL};function te(R,S){if(S.type===Yn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===dn||S.magFilter===ho||S.magFilter===cr||S.magFilter===ii||S.minFilter===dn||S.minFilter===ho||S.minFilter===cr||S.minFilter===ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,x[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,x[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,x[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,M[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,M[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,B[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Jt||S.minFilter!==cr&&S.minFilter!==ii||S.type===Yn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let T=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,T.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function we(R,S){let T=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",C));let V=S.source,k=d.get(V);k===void 0&&(k={},d.set(V,k));let O=K(S);if(O!==R.__cacheKey){k[O]===void 0&&(k[O]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,T=!0),k[O].usedTimes++;let ie=k[R.__cacheKey];ie!==void 0&&(k[R.__cacheKey].usedTimes--,ie.usedTimes===0&&E(S)),R.__cacheKey=O,R.__webglTexture=k[O].texture}return T}function Y(R,S,T){let V=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(V=i.TEXTURE_3D);let k=we(R,S),O=S.source;t.bindTexture(V,R.__webglTexture,i.TEXTURE0+T);let ie=n.get(O);if(O.version!==ie.__version||k===!0){t.activeTexture(i.TEXTURE0+T);let se=rt.getPrimaries(rt.workingColorSpace),he=S.colorSpace===$i?null:rt.getPrimaries(S.colorSpace),Q=S.colorSpace===$i||se===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ee=y(S.image,!1,s.maxTextureSize);ee=me(S,ee);let pe=r.convert(S.format,S.colorSpace),xe=r.convert(S.type),be=b(S.internalFormat,pe,xe,S.colorSpace,S.isVideoTexture);te(V,S);let ue,Te=S.mipmaps,Be=S.isVideoTexture!==!0,ot=ie.__version===void 0||k===!0,X=O.dataReady,De=N(S,ee);if(S.isDepthTexture)be=v(S.format===Mr,S.type),ot&&(Be?t.texStorage2D(i.TEXTURE_2D,1,be,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,be,ee.width,ee.height,0,pe,xe,null));else if(S.isDataTexture)if(Te.length>0){Be&&ot&&t.texStorage2D(i.TEXTURE_2D,De,be,Te[0].width,Te[0].height);for(let ce=0,_e=Te.length;ce<_e;ce++)ue=Te[ce],Be?X&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,ue.width,ue.height,pe,xe,ue.data):t.texImage2D(i.TEXTURE_2D,ce,be,ue.width,ue.height,0,pe,xe,ue.data);S.generateMipmaps=!1}else Be?(ot&&t.texStorage2D(i.TEXTURE_2D,De,be,ee.width,ee.height),X&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ee.width,ee.height,pe,xe,ee.data)):t.texImage2D(i.TEXTURE_2D,0,be,ee.width,ee.height,0,pe,xe,ee.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Be&&ot&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,be,Te[0].width,Te[0].height,ee.depth);for(let ce=0,_e=Te.length;ce<_e;ce++)if(ue=Te[ce],S.format!==Dn)if(pe!==null)if(Be){if(X)if(S.layerUpdates.size>0){let Fe=xf(ue.width,ue.height,S.format,S.type);for(let Ne of S.layerUpdates){let Qe=ue.data.subarray(Ne*Fe/ue.data.BYTES_PER_ELEMENT,(Ne+1)*Fe/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,Ne,ue.width,ue.height,1,pe,Qe)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,ue.width,ue.height,ee.depth,pe,ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,be,ue.width,ue.height,ee.depth,0,ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?X&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,ue.width,ue.height,ee.depth,pe,xe,ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,be,ue.width,ue.height,ee.depth,0,pe,xe,ue.data)}else{Be&&ot&&t.texStorage2D(i.TEXTURE_2D,De,be,Te[0].width,Te[0].height);for(let ce=0,_e=Te.length;ce<_e;ce++)ue=Te[ce],S.format!==Dn?pe!==null?Be?X&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,ue.width,ue.height,pe,ue.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,be,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?X&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,ue.width,ue.height,pe,xe,ue.data):t.texImage2D(i.TEXTURE_2D,ce,be,ue.width,ue.height,0,pe,xe,ue.data)}else if(S.isDataArrayTexture)if(Be){if(ot&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,be,ee.width,ee.height,ee.depth),X)if(S.layerUpdates.size>0){let ce=xf(ee.width,ee.height,S.format,S.type);for(let _e of S.layerUpdates){let Fe=ee.data.subarray(_e*ce/ee.data.BYTES_PER_ELEMENT,(_e+1)*ce/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_e,ee.width,ee.height,1,pe,xe,Fe)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,pe,xe,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,be,ee.width,ee.height,ee.depth,0,pe,xe,ee.data);else if(S.isData3DTexture)Be?(ot&&t.texStorage3D(i.TEXTURE_3D,De,be,ee.width,ee.height,ee.depth),X&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,pe,xe,ee.data)):t.texImage3D(i.TEXTURE_3D,0,be,ee.width,ee.height,ee.depth,0,pe,xe,ee.data);else if(S.isFramebufferTexture){if(ot)if(Be)t.texStorage2D(i.TEXTURE_2D,De,be,ee.width,ee.height);else{let ce=ee.width,_e=ee.height;for(let Fe=0;Fe<De;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,be,ce,_e,0,pe,xe,null),ce>>=1,_e>>=1}}else if(Te.length>0){if(Be&&ot){let ce=Ae(Te[0]);t.texStorage2D(i.TEXTURE_2D,De,be,ce.width,ce.height)}for(let ce=0,_e=Te.length;ce<_e;ce++)ue=Te[ce],Be?X&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,pe,xe,ue):t.texImage2D(i.TEXTURE_2D,ce,be,pe,xe,ue);S.generateMipmaps=!1}else if(Be){if(ot){let ce=Ae(ee);t.texStorage2D(i.TEXTURE_2D,De,be,ce.width,ce.height)}X&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,xe,ee)}else t.texImage2D(i.TEXTURE_2D,0,be,pe,xe,ee);g(S)&&m(V),ie.__version=O.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ne(R,S,T){if(S.image.length!==6)return;let V=we(R,S),k=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+T);let O=n.get(k);if(k.version!==O.__version||V===!0){t.activeTexture(i.TEXTURE0+T);let ie=rt.getPrimaries(rt.workingColorSpace),se=S.colorSpace===$i?null:rt.getPrimaries(S.colorSpace),he=S.colorSpace===$i||ie===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let Q=S.isCompressedTexture||S.image[0].isCompressedTexture,ee=S.image[0]&&S.image[0].isDataTexture,pe=[];for(let _e=0;_e<6;_e++)!Q&&!ee?pe[_e]=y(S.image[_e],!0,s.maxCubemapSize):pe[_e]=ee?S.image[_e].image:S.image[_e],pe[_e]=me(S,pe[_e]);let xe=pe[0],be=r.convert(S.format,S.colorSpace),ue=r.convert(S.type),Te=b(S.internalFormat,be,ue,S.colorSpace),Be=S.isVideoTexture!==!0,ot=O.__version===void 0||V===!0,X=k.dataReady,De=N(S,xe);te(i.TEXTURE_CUBE_MAP,S);let ce;if(Q){Be&&ot&&t.texStorage2D(i.TEXTURE_CUBE_MAP,De,Te,xe.width,xe.height);for(let _e=0;_e<6;_e++){ce=pe[_e].mipmaps;for(let Fe=0;Fe<ce.length;Fe++){let Ne=ce[Fe];S.format!==Dn?be!==null?Be?X&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe,0,0,Ne.width,Ne.height,be,Ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe,Te,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe,0,0,Ne.width,Ne.height,be,ue,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe,Te,Ne.width,Ne.height,0,be,ue,Ne.data)}}}else{if(ce=S.mipmaps,Be&&ot){ce.length>0&&De++;let _e=Ae(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,De,Te,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(ee){Be?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,pe[_e].width,pe[_e].height,be,ue,pe[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Te,pe[_e].width,pe[_e].height,0,be,ue,pe[_e].data);for(let Fe=0;Fe<ce.length;Fe++){let Qe=ce[Fe].image[_e].image;Be?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe+1,0,0,Qe.width,Qe.height,be,ue,Qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe+1,Te,Qe.width,Qe.height,0,be,ue,Qe.data)}}else{Be?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,be,ue,pe[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Te,be,ue,pe[_e]);for(let Fe=0;Fe<ce.length;Fe++){let Ne=ce[Fe];Be?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe+1,0,0,be,ue,Ne.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe+1,Te,be,ue,Ne.image[_e])}}}g(S)&&m(i.TEXTURE_CUBE_MAP),O.__version=k.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ge(R,S,T,V,k,O){let ie=r.convert(T.format,T.colorSpace),se=r.convert(T.type),he=b(T.internalFormat,ie,se,T.colorSpace),Q=n.get(S),ee=n.get(T);if(ee.__renderTarget=S,!Q.__hasExternalTextures){let pe=Math.max(1,S.width>>O),xe=Math.max(1,S.height>>O);k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?t.texImage3D(k,O,he,pe,xe,S.depth,0,ie,se,null):t.texImage2D(k,O,he,pe,xe,0,ie,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),ve(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,k,ee.__webglTexture,0,fe(S)):(k===i.TEXTURE_2D||k>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,k,ee.__webglTexture,O),t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(R,S,T){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let V=S.depthTexture,k=V&&V.isDepthTexture?V.type:null,O=v(S.stencilBuffer,k),ie=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=fe(S);ve(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se,O,S.width,S.height):T?i.renderbufferStorageMultisample(i.RENDERBUFFER,se,O,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,O,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,R)}else{let V=S.textures;for(let k=0;k<V.length;k++){let O=V[k],ie=r.convert(O.format,O.colorSpace),se=r.convert(O.type),he=b(O.internalFormat,ie,se,O.colorSpace),Q=fe(S);T&&ve(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,he,S.width,S.height):ve(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Q,he,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,he,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ie(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let V=n.get(S.depthTexture);V.__renderTarget=S,(!V.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),J(S.depthTexture,0);let k=V.__webglTexture,O=fe(S);if(S.depthTexture.format===pr)ve(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,k,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,k,0);else if(S.depthTexture.format===Mr)ve(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,k,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,k,0);else throw new Error("Unknown depthTexture format")}function Ue(R){let S=n.get(R),T=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let V=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),V){let k=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,V.removeEventListener("dispose",k)};V.addEventListener("dispose",k),S.__depthDisposeCallback=k}S.__boundDepthTexture=V}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(T)throw new Error("target.depthTexture not supported in Cube render targets");Ie(S.__webglFramebuffer,R)}else if(T){S.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[V]),S.__webglDepthbuffer[V]===void 0)S.__webglDepthbuffer[V]=i.createRenderbuffer(),de(S.__webglDepthbuffer[V],R,!1);else{let k=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=S.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,O),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,O)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),de(S.__webglDepthbuffer,R,!1);else{let V=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,k)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function z(R,S,T){let V=n.get(R);S!==void 0&&ge(V.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),T!==void 0&&Ue(R)}function le(R){let S=R.texture,T=n.get(R),V=n.get(S);R.addEventListener("dispose",L);let k=R.textures,O=R.isWebGLCubeRenderTarget===!0,ie=k.length>1;if(ie||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=S.version,o.memory.textures++),O){T.__webglFramebuffer=[];for(let se=0;se<6;se++)if(S.mipmaps&&S.mipmaps.length>0){T.__webglFramebuffer[se]=[];for(let he=0;he<S.mipmaps.length;he++)T.__webglFramebuffer[se][he]=i.createFramebuffer()}else T.__webglFramebuffer[se]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){T.__webglFramebuffer=[];for(let se=0;se<S.mipmaps.length;se++)T.__webglFramebuffer[se]=i.createFramebuffer()}else T.__webglFramebuffer=i.createFramebuffer();if(ie)for(let se=0,he=k.length;se<he;se++){let Q=n.get(k[se]);Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&ve(R)===!1){T.__webglMultisampledFramebuffer=i.createFramebuffer(),T.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,T.__webglMultisampledFramebuffer);for(let se=0;se<k.length;se++){let he=k[se];T.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,T.__webglColorRenderbuffer[se]);let Q=r.convert(he.format,he.colorSpace),ee=r.convert(he.type),pe=b(he.internalFormat,Q,ee,he.colorSpace,R.isXRRenderTarget===!0),xe=fe(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,pe,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,T.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(T.__webglDepthRenderbuffer=i.createRenderbuffer(),de(T.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(O){t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),te(i.TEXTURE_CUBE_MAP,S);for(let se=0;se<6;se++)if(S.mipmaps&&S.mipmaps.length>0)for(let he=0;he<S.mipmaps.length;he++)ge(T.__webglFramebuffer[se][he],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,he);else ge(T.__webglFramebuffer[se],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);g(S)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ie){for(let se=0,he=k.length;se<he;se++){let Q=k[se],ee=n.get(Q);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture),te(i.TEXTURE_2D,Q),ge(T.__webglFramebuffer,R,Q,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,0),g(Q)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(se=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,V.__webglTexture),te(se,S),S.mipmaps&&S.mipmaps.length>0)for(let he=0;he<S.mipmaps.length;he++)ge(T.__webglFramebuffer[he],R,S,i.COLOR_ATTACHMENT0,se,he);else ge(T.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,se,0);g(S)&&m(se),t.unbindTexture()}R.depthBuffer&&Ue(R)}function G(R){let S=R.textures;for(let T=0,V=S.length;T<V;T++){let k=S[T];if(g(k)){let O=_(R),ie=n.get(k).__webglTexture;t.bindTexture(O,ie),m(O),t.unbindTexture()}}}let $=[],I=[];function Ee(R){if(R.samples>0){if(ve(R)===!1){let S=R.textures,T=R.width,V=R.height,k=i.COLOR_BUFFER_BIT,O=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=n.get(R),se=S.length>1;if(se)for(let he=0;he<S.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let he=0;he<S.length;he++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(k|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(k|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ie.__webglColorRenderbuffer[he]);let Q=n.get(S[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Q,0)}i.blitFramebuffer(0,0,T,V,0,0,T,V,k,i.NEAREST),c===!0&&($.length=0,I.length=0,$.push(i.COLOR_ATTACHMENT0+he),R.depthBuffer&&R.resolveDepthBuffer===!1&&($.push(O),I.push(O),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let he=0;he<S.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,ie.__webglColorRenderbuffer[he]);let Q=n.get(S[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,Q,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function fe(R){return Math.min(s.maxSamples,R.samples)}function ve(R){let S=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ye(R){let S=o.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function me(R,S){let T=R.colorSpace,V=R.format,k=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||T!==Qt&&T!==$i&&(rt.getTransfer(T)===_t?(V!==Dn||k!==Si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",T)),S}function Ae(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=F,this.setTexture2D=J,this.setTexture2DArray=j,this.setTexture3D=ae,this.setTextureCube=W,this.rebindTextures=z,this.setupRenderTarget=le,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=ve}function Ov(i,e){function t(n,s=$i){let r,o=rt.getTransfer(s);if(n===Si)return i.UNSIGNED_BYTE;if(n===Xh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yf)return i.BYTE;if(n===$f)return i.SHORT;if(n===xo)return i.UNSIGNED_SHORT;if(n===Wh)return i.INT;if(n===Ts)return i.UNSIGNED_INT;if(n===Yn)return i.FLOAT;if(n===Uo)return i.HALF_FLOAT;if(n===Kf)return i.ALPHA;if(n===Jf)return i.RGB;if(n===Dn)return i.RGBA;if(n===jf)return i.LUMINANCE;if(n===Qf)return i.LUMINANCE_ALPHA;if(n===pr)return i.DEPTH_COMPONENT;if(n===Mr)return i.DEPTH_STENCIL;if(n===Yh)return i.RED;if(n===$h)return i.RED_INTEGER;if(n===ep)return i.RG;if(n===Zh)return i.RG_INTEGER;if(n===Kh)return i.RGBA_INTEGER;if(n===Ea||n===Sa||n===Ta||n===Aa)if(o===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Al||n===Rl||n===Cl||n===Il)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pl||n===Ll||n===Dl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pl||n===Ll)return o===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Dl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ul||n===Nl||n===Ol||n===Fl||n===Bl||n===kl||n===Hl||n===zl||n===Gl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ul)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ol)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ql)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ra||n===$l||n===Zl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ra)return o===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tp||n===Kl||n===Jl||n===jl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ra)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function zv(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,op(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,b,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,_,b):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===fn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===fn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),b=_.envMap,v=_.envMapRotation;b&&(g.envMap.value=b,bs.copy(v),bs.x*=-1,bs.y*=-1,bs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),g.envMapRotation.value.setFromMatrix4(Hv.makeRotationFromEuler(bs)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,_,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=b*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===fn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Gv(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,b){let v=b.program;n.uniformBlockBinding(_,v)}function l(_,b){let v=s[_.id];v===void 0&&(p(_),v=h(_),s[_.id]=v,_.addEventListener("dispose",g));let N=b.program;n.updateUBOMapping(_,N);let C=e.render.frame;r[_.id]!==C&&(d(_),r[_.id]=C)}function h(_){let b=u();_.__bindingPointIndex=b;let v=i.createBuffer(),N=_.__size,C=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,N,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let b=s[_.id],v=_.uniforms,N=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let C=0,L=v.length;C<L;C++){let D=Array.isArray(v[C])?v[C]:[v[C]];for(let E=0,w=D.length;E<w;E++){let U=D[E];if(f(U,C,E,N)===!0){let F=U.__offset,H=Array.isArray(U.value)?U.value:[U.value],K=0;for(let J=0;J<H.length;J++){let j=H[J],ae=y(j);typeof j=="number"||typeof j=="boolean"?(U.__data[0]=j,i.bufferSubData(i.UNIFORM_BUFFER,F+K,U.__data)):j.isMatrix3?(U.__data[0]=j.elements[0],U.__data[1]=j.elements[1],U.__data[2]=j.elements[2],U.__data[3]=0,U.__data[4]=j.elements[3],U.__data[5]=j.elements[4],U.__data[6]=j.elements[5],U.__data[7]=0,U.__data[8]=j.elements[6],U.__data[9]=j.elements[7],U.__data[10]=j.elements[8],U.__data[11]=0):(j.toArray(U.__data,K),K+=ae.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,b,v,N){let C=_.value,L=b+"_"+v;if(N[L]===void 0)return typeof C=="number"||typeof C=="boolean"?N[L]=C:N[L]=C.clone(),!0;{let D=N[L];if(typeof C=="number"||typeof C=="boolean"){if(D!==C)return N[L]=C,!0}else if(D.equals(C)===!1)return D.copy(C),!0}return!1}function p(_){let b=_.uniforms,v=0,N=16;for(let L=0,D=b.length;L<D;L++){let E=Array.isArray(b[L])?b[L]:[b[L]];for(let w=0,U=E.length;w<U;w++){let F=E[w],H=Array.isArray(F.value)?F.value:[F.value];for(let K=0,J=H.length;K<J;K++){let j=H[K],ae=y(j),W=v%N,x=W%ae.boundary,M=W+x;v+=x,M!==0&&N-M<ae.storage&&(v+=N-M),F.__data=new Float32Array(ae.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=ae.storage}}}let C=v%N;return C>0&&(v+=N-C),_.__size=v,_.__cache={},this}function y(_){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),b}function g(_){let b=_.target;b.removeEventListener("dispose",g);let v=o.indexOf(b.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}function fa(i,e,t,n,s,r){or.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(no.x=r*or.x-s*or.y,no.y=s*or.x+r*or.y):no.copy(or),i.copy(e),i.x+=no.x,i.y+=no.y,i.applyMatrix4(dp)}function ya(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(Ga.fromBufferAttribute(o,s),Va.fromBufferAttribute(o,r),t.distanceSqToSegment(Ga,Va,hl,If)>n)return;hl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(hl);if(!(c<e.near||c>e.far))return{distance:c,point:If.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}function Uf(i,e,t,n,s,r,o){let a=gh.distanceSqToPoint(i);if(a<t){let c=new P;gh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function tu(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}function Nf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function qv(i,e){let t=1-i;return t*t*e}function Yv(i,e){return 2*(1-i)*i*e}function $v(i,e){return i*i*e}function mo(i,e,t,n){return qv(i,e)+Yv(i,t)+$v(i,n)}function Zv(i,e){let t=1-i;return t*t*t*e}function Kv(i,e){let t=1-i;return 3*t*t*i*e}function Jv(i,e){return 3*(1-i)*i*i*e}function jv(i,e){return i*i*i*e}function go(i,e,t,n,s){return Zv(i,e)+Kv(i,t)+Jv(i,n)+jv(i,s)}function fp(i,e,t,n,s){let r,o;if(s===mM(i,e,t,n)>0)for(r=e;r<t;r+=n)o=Of(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=Of(r,i[r],i[r+1],o);return o&&hc(o,o.next)&&(Po(o),o=o.next),o}function Ps(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(hc(t,t.next)||Dt(t.prev,t,t.next)===0)){if(Po(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Co(i,e,t,n,s,r,o){if(!i)return;!o&&r&&lM(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?tM(i,n,s,r):eM(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Po(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=nM(Ps(i),e,t),Co(i,e,t,n,s,r,2)):o===2&&iM(i,e,t,n,s,r):Co(Ps(i),e,t,n,s,r,1);break}}}function eM(i){let e=i.prev,t=i,n=i.next;if(Dt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l,p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&dr(s,a,r,c,o,l,p.x,p.y)&&Dt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function tM(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Dt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,p=h<u?h<d?h:d:u<d?u:d,y=a>c?a>l?a:l:c>l?c:l,g=h>u?h>d?h:d:u>d?u:d,m=Eh(f,p,e,t,n),_=Eh(y,g,e,t,n),b=i.prevZ,v=i.nextZ;for(;b&&b.z>=m&&v&&v.z<=_;){if(b.x>=f&&b.x<=y&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&dr(a,h,c,u,l,d,b.x,b.y)&&Dt(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=f&&v.x<=y&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&dr(a,h,c,u,l,d,v.x,v.y)&&Dt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=m;){if(b.x>=f&&b.x<=y&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&dr(a,h,c,u,l,d,b.x,b.y)&&Dt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=_;){if(v.x>=f&&v.x<=y&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&dr(a,h,c,u,l,d,v.x,v.y)&&Dt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function nM(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!hc(s,r)&&pp(s,n,n.next,r)&&Io(s,r)&&Io(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Po(n),Po(n.next),n=i=r),n=n.next}while(n!==i);return Ps(n)}function iM(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&dM(o,a)){let c=mp(o,a);o=Ps(o,o.next),c=Ps(c,c.next),Co(o,e,t,n,s,r,0),Co(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function sM(i,e,t,n){let s=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=fp(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(uM(l));for(s.sort(rM),r=0;r<s.length;r++)t=oM(s[r],t);return t}function rM(i,e){return i.x-e.x}function oM(i,e){let t=aM(i,e);if(!t)return e;let n=mp(t,i);return Ps(n,n.next),Ps(t,t.next)}function aM(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&dr(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Io(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&cM(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function cM(i,e){return Dt(i.prev,i,e.prev)<0&&Dt(e.next,i,i.next)<0}function lM(i,e,t,n){let s=i;do s.z===0&&(s.z=Eh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,hM(s)}function hM(i){let e,t,n,s,r,o,a,c,l=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(o>1);return i}function Eh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function uM(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function dr(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function dM(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!fM(i,e)&&(Io(i,e)&&Io(e,i)&&pM(i,e)&&(Dt(i.prev,i,e.prev)||Dt(i,e.prev,e))||hc(i,e)&&Dt(i.prev,i,i.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function hc(i,e){return i.x===e.x&&i.y===e.y}function pp(i,e,t,n){let s=ba(Dt(i,e,t)),r=ba(Dt(i,e,n)),o=ba(Dt(t,n,i)),a=ba(Dt(t,n,e));return!!(s!==r&&o!==a||s===0&&Ma(i,t,e)||r===0&&Ma(i,n,e)||o===0&&Ma(t,i,n)||a===0&&Ma(t,e,n))}function Ma(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ba(i){return i>0?1:i<0?-1:0}function fM(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&pp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Io(i,e){return Dt(i.prev,i,i.next)<0?Dt(i,e,i.next)>=0&&Dt(i,i.prev,e)>=0:Dt(i,e,i.prev)<0||Dt(i,i.next,e)<0}function pM(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function mp(i,e){let t=new Sh(i.i,i.x,i.y),n=new Sh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Of(i,e,t,n){let s=new Sh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Po(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Sh(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function mM(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}function Ff(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Bf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function yM(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function xM(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}function wa(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function _M(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function vM(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function kf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function gp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}function MM(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ri;case"vector":case"vector2":case"vector3":case"vector4":return Ii;case"color":return ec;case"quaternion":return Ci;case"bool":case"boolean":return is;case"string":return ss}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function bM(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=MM(i.type);if(i.times===void 0){let t=[],n=[];gp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}function Wf(i,e){return i.distance-e.distance}function Bh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Bh(r[o],e,t,!0)}}var kh,zm,vd,Gm,Xf,Hh,vi,si,fn,bt,Ji,fr,Md,bd,wd,Vm,Es,Wm,Xm,qm,Ym,$m,Zm,Km,Jm,gl,yl,jm,Qm,e0,t0,n0,i0,s0,r0,o0,xl,_l,vl,yr,Ml,bl,wl,El,zh,a0,c0,ji,l0,h0,u0,Gh,d0,f0,p0,Ed,m0,qf,xr,_r,Sl,Tl,oc,rn,bi,yo,Jt,Vh,cr,dn,ho,ii,Si,Yf,$f,xo,Wh,Ts,Yn,Uo,Xh,qh,vr,Zf,Kf,Jf,Dn,jf,Qf,pr,Mr,Yh,$h,ep,Zh,Kh,Ea,Sa,Ta,Aa,Al,Rl,Cl,Il,Pl,Ll,Dl,Ul,Nl,Ol,Fl,Bl,kl,Hl,zl,Gl,Vl,Wl,Xl,ql,Yl,Ra,$l,Zl,tp,Kl,Jl,jl,g0,y0,x0,br,wr,Uc,lr,hr,Ca,Jh,_0,np,ac,No,v0,M0,jh,b0,$i,ct,Qt,cc,_t,Vs,Sd,w0,E0,S0,ip,T0,A0,R0,C0,Ql,Td,wi,Ia,Ti,Zt,Ad,uo,Er,Bt,Me,Ke,Nc,Rd,rt,Cd,Id,Pd,Ld,Dd,Ws,eh,K0,Pa,J0,Wt,dt,th,Ai,La,nh,Ct,P,Fc,Ud,pn,pi,Vn,Xo,Xs,qs,Ys,Gi,Vi,ys,Jr,qo,Yo,xs,j0,jr,kc,Tn,mi,Hc,$o,Wi,zc,Zo,Gc,As,Xe,$s,Wn,Q0,eg,Xi,Ko,En,Nd,Od,jt,vo,tg,Fd,Zs,gi,Jo,Qr,ng,ig,Bd,kd,Hd,zd,sg,Ks,Vc,It,Xn,yi,Wc,xi,Js,js,Gd,Xc,qc,Yc,$c,Zc,Kc,Zi,rp,qi,jo,Re,Kt,rg,on,Et,Ot,Qo,yt,Da,Ua,it,og,Ln,jc,Qs,Sn,eo,Vt,Ut,Vd,_s,ea,Wd,ta,na,ia,Qc,sa,Xd,ra,$e,je,lg,hg,ug,mn,Na,Yi,qd,Yd,Ft,er,tr,ih,Oa,sh,el,dg,fg,Mi,vs,aa,Mo,qt,mg,gg,yg,xg,_g,vg,Mg,bg,wg,Eg,Sg,Tg,Ag,Rg,Cg,Ig,Pg,Lg,Dg,Ug,Ng,Og,Fg,Bg,kg,Hg,zg,Gg,Vg,Wg,Xg,qg,Yg,$g,Zg,Kg,Jg,jg,Qg,ey,ty,ny,iy,sy,ry,oy,ay,cy,ly,hy,uy,dy,fy,py,my,gy,yy,xy,_y,vy,My,by,wy,Ey,Sy,Ty,Ay,Ry,Cy,Iy,Py,Ly,Dy,Uy,Ny,Oy,Fy,By,ky,Hy,zy,Gy,Vy,Wy,Xy,qy,Yy,$y,Zy,Ky,Jy,jy,Qy,ex,tx,nx,ix,sx,rx,ox,ax,cx,lx,hx,ux,dx,fx,px,mx,gx,yx,xx,_x,vx,Mx,bx,wx,Ex,Sx,Tx,Ax,Rx,Cx,Ix,Px,Lx,Dx,Ux,Nx,Ox,Fx,Bx,kx,Hx,zx,Gx,Vx,Wx,Xx,qx,Yx,tt,Le,ni,ca,Ms,$x,Tr,ur,$d,Ss,tl,Zd,nl,il,sl,rl,ws,nr,Kd,Fa,Ba,cp,ef,lp,hp,up,tf,nf,sf,rf,of,rh,oh,ah,ol,gr,J_,j_,lf,ha,av,cv,hv,xv,lh,hh,Sv,uh,dh,Cv,Iv,Lv,fh,nt,Fv,po,Bv,kv,ph,mh,bs,Hv,bo,Rs,Ar,Rr,nn,Cs,wo,ir,to,sr,rr,or,no,dp,ua,io,da,_f,al,vf,ka,Mf,bf,wf,Vv,Ef,pa,cl,Sf,ll,Ha,Eo,za,Tf,Wv,Cr,Is,ar,Af,ma,Rf,Xv,so,ro,es,So,Ga,Va,Cf,oo,ga,hl,If,Ir,Pf,Lf,Wa,Xa,To,Df,gh,xa,_a,qa,an,Nn,Ao,yh,va,ul,dl,fl,xh,Ya,_h,$a,vh,Za,Mh,Ka,bh,wh,Ro,ts,$n,ri,at,Pt,Ja,Zn,oi,Qv,Qi,ja,gM,ai,Pr,Lr,We,An,Je,Rn,ht,ns,Th,Qa,Ah,On,is,ec,Ri,Rh,Ci,ss,Ii,Dr,Ki,Ch,wM,Pi,_i,Ih,Lo,Ph,tc,Ur,rs,pl,Hf,zf,Do,Lh,nc,Gf,ao,ml,Dh,Kn,Uh,Jn,os,ic,Nh,nu,EM,iu,SM,TM,AM,RM,CM,IM,PM,Oh,Mt,Fh,LM,sc,Vf,rc,ci=Rt(()=>{kh="170",zm=0,vd=1,Gm=2,Xf=1,Hh=2,vi=3,si=0,fn=1,bt=2,Ji=0,fr=1,Md=2,bd=3,wd=4,Vm=5,Es=100,Wm=101,Xm=102,qm=103,Ym=104,$m=200,Zm=201,Km=202,Jm=203,gl=204,yl=205,jm=206,Qm=207,e0=208,t0=209,n0=210,i0=211,s0=212,r0=213,o0=214,xl=0,_l=1,vl=2,yr=3,Ml=4,bl=5,wl=6,El=7,zh=0,a0=1,c0=2,ji=0,l0=1,h0=2,u0=3,Gh=4,d0=5,f0=6,p0=7,Ed="attached",m0="detached",qf=300,xr=301,_r=302,Sl=303,Tl=304,oc=306,rn=1e3,bi=1001,yo=1002,Jt=1003,Vh=1004,cr=1005,dn=1006,ho=1007,ii=1008,Si=1009,Yf=1010,$f=1011,xo=1012,Wh=1013,Ts=1014,Yn=1015,Uo=1016,Xh=1017,qh=1018,vr=1020,Zf=35902,Kf=1021,Jf=1022,Dn=1023,jf=1024,Qf=1025,pr=1026,Mr=1027,Yh=1028,$h=1029,ep=1030,Zh=1031,Kh=1033,Ea=33776,Sa=33777,Ta=33778,Aa=33779,Al=35840,Rl=35841,Cl=35842,Il=35843,Pl=36196,Ll=37492,Dl=37496,Ul=37808,Nl=37809,Ol=37810,Fl=37811,Bl=37812,kl=37813,Hl=37814,zl=37815,Gl=37816,Vl=37817,Wl=37818,Xl=37819,ql=37820,Yl=37821,Ra=36492,$l=36494,Zl=36495,tp=36283,Kl=36284,Jl=36285,jl=36286,g0=2200,y0=2201,x0=2202,br=2300,wr=2301,Uc=2302,lr=2400,hr=2401,Ca=2402,Jh=2500,_0=2501,np=0,ac=1,No=2,v0=3200,M0=3201,jh=0,b0=1,$i="",ct="srgb",Qt="srgb-linear",cc="linear",_t="srgb",Vs=7680,Sd=519,w0=512,E0=513,S0=514,ip=515,T0=516,A0=517,R0=518,C0=519,Ql=35044,Td="300 es",wi=2e3,Ia=2001,Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ad=1234567,uo=Math.PI/180,Er=180/Math.PI;Bt={DEG2RAD:uo,RAD2DEG:Er,generateUUID:Un,clamp:Ht,euclideanModulo:Qh,mapLinear:I0,inverseLerp:P0,lerp:fo,damp:L0,pingpong:D0,smoothstep:U0,smootherstep:N0,randInt:O0,randFloat:F0,randFloatSpread:B0,seededRandom:k0,degToRad:H0,radToDeg:z0,isPowerOfTwo:G0,ceilPowerOfTwo:V0,floorPowerOfTwo:W0,setQuaternionFromProperEuler:X0,normalize:gt,denormalize:qn},Me=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ke=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],y=s[0],g=s[3],m=s[6],_=s[1],b=s[4],v=s[7],N=s[2],C=s[5],L=s[8];return r[0]=o*y+a*_+c*N,r[3]=o*g+a*b+c*C,r[6]=o*m+a*v+c*L,r[1]=l*y+h*_+u*N,r[4]=l*g+h*b+u*C,r[7]=l*m+h*v+u*L,r[2]=d*y+f*_+p*N,r[5]=d*g+f*b+p*C,r[8]=d*m+f*v+p*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=u*y,e[1]=(s*l-h*n)*y,e[2]=(a*n-s*o)*y,e[3]=d*y,e[4]=(h*t-s*c)*y,e[5]=(s*r-a*t)*y,e[6]=f*y,e[7]=(n*c-l*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Nc.makeScale(e,t)),this}rotate(e){return this.premultiply(Nc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Nc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Nc=new Ke;Rd={};rt={enabled:!0,workingColorSpace:Qt,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===_t&&(i.r=Ei(i.r),i.g=Ei(i.g),i.b=Ei(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===_t&&(i.r=mr(i.r),i.g=mr(i.g),i.b=mr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===$i?cc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};Cd=[.64,.33,.3,.6,.15,.06],Id=[.2126,.7152,.0722],Pd=[.3127,.329],Ld=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dd=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);rt.define({[Qt]:{primaries:Cd,whitePoint:Pd,transfer:cc,toXYZ:Ld,fromXYZ:Dd,luminanceCoefficients:Id,workingColorSpaceConfig:{unpackColorSpace:ct},outputColorSpaceConfig:{drawingBufferColorSpace:ct}},[ct]:{primaries:Cd,whitePoint:Pd,transfer:_t,toXYZ:Ld,fromXYZ:Dd,luminanceCoefficients:Id,outputColorSpaceConfig:{drawingBufferColorSpace:ct}}});eh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ws===void 0&&(Ws=_o("canvas")),Ws.width=e.width,Ws.height=e.height;let n=Ws.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ws}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_o("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ei(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ei(t[n]/255)*255):t[n]=Ei(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},K0=0,Pa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Un(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Oc(s[o].image)):r.push(Oc(s[o]))}else r=Oc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};J0=0,Wt=class i extends Ti{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=bi,s=bi,r=dn,o=ii,a=Dn,c=Si,l=i.DEFAULT_ANISOTROPY,h=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=Un(),this.name="",this.source=new Pa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rn:e.x=e.x-Math.floor(e.x);break;case bi:e.x=e.x<0?0:1;break;case yo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rn:e.y=e.y-Math.floor(e.y);break;case bi:e.y=e.y<0?0:1;break;case yo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=qf;Wt.DEFAULT_ANISOTROPY=1;dt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],y=c[2],g=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,v=(f+1)/2,N=(m+1)/2,C=(h+d)/4,L=(u+y)/4,D=(p+g)/4;return b>v&&b>N?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=C/n,r=L/n):v>N?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=C/s,r=D/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=L/r,s=D/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-p)*(g-p)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-y)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},th=class extends Ti{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Wt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Pa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ai=class extends th{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},La=class extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},nh=class extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ct=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],y=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=y;return}if(u!==y||c!==d||l!==f||h!==p){let g=1-a,m=c*d+l*f+h*p+u*y,_=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){let N=Math.sqrt(b),C=Math.atan2(N,m*_);g=Math.sin(g*C)/N,a=Math.sin(a*C)/N}let v=a*_;if(c=c*g+d*v,l=l*g+f*v,h=h*g+p*v,u=u*g+y*v,g===1-a){let N=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=N,l*=N,h*=N,u*=N}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+h*u+c*f-l*d,e[t+1]=c*p+h*d+l*u-a*f,e[t+2]=l*p+h*f+a*d-c*u,e[t+3]=h*p-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ud.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ud.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fc.copy(this).projectOnVector(e),this.sub(Fc)}reflect(e){return this.sub(Fc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fc=new P,Ud=new Ct,pn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Vn):Vn.fromBufferAttribute(r,o),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xo.copy(n.boundingBox)),Xo.applyMatrix4(e.matrixWorld),this.union(Xo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Jr),qo.subVectors(this.max,Jr),Xs.subVectors(e.a,Jr),qs.subVectors(e.b,Jr),Ys.subVectors(e.c,Jr),Gi.subVectors(qs,Xs),Vi.subVectors(Ys,qs),ys.subVectors(Xs,Ys);let t=[0,-Gi.z,Gi.y,0,-Vi.z,Vi.y,0,-ys.z,ys.y,Gi.z,0,-Gi.x,Vi.z,0,-Vi.x,ys.z,0,-ys.x,-Gi.y,Gi.x,0,-Vi.y,Vi.x,0,-ys.y,ys.x,0];return!Bc(t,Xs,qs,Ys,qo)||(t=[1,0,0,0,1,0,0,0,1],!Bc(t,Xs,qs,Ys,qo))?!1:(Yo.crossVectors(Gi,Vi),t=[Yo.x,Yo.y,Yo.z],Bc(t,Xs,qs,Ys,qo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},pi=[new P,new P,new P,new P,new P,new P,new P,new P],Vn=new P,Xo=new pn,Xs=new P,qs=new P,Ys=new P,Gi=new P,Vi=new P,ys=new P,Jr=new P,qo=new P,Yo=new P,xs=new P;j0=new pn,jr=new P,kc=new P,Tn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):j0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;jr.subVectors(e,this.center);let t=jr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(jr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(jr.copy(e.center).add(kc)),this.expandByPoint(jr.copy(e.center).sub(kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},mi=new P,Hc=new P,$o=new P,Wi=new P,zc=new P,Zo=new P,Gc=new P,As=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Hc.copy(e).add(t).multiplyScalar(.5),$o.copy(t).sub(e).normalize(),Wi.copy(this.origin).sub(Hc);let r=e.distanceTo(t)*.5,o=-this.direction.dot($o),a=Wi.dot(this.direction),c=-Wi.dot($o),l=Wi.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*c-a,d=o*a-c,p=r*h,u>=0)if(d>=-p)if(d<=p){let y=1/h;u*=y,d*=y,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Hc).addScaledVector($o,d),f}intersectSphere(e,t){mi.subVectors(e.center,this.origin);let n=mi.dot(this.direction),s=mi.dot(mi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,n,s,r){zc.subVectors(t,e),Zo.subVectors(n,e),Gc.crossVectors(zc,Zo);let o=this.direction.dot(Gc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wi.subVectors(this.origin,e);let c=a*this.direction.dot(Zo.crossVectors(Wi,Zo));if(c<0)return null;let l=a*this.direction.dot(zc.cross(Wi));if(l<0||c+l>o)return null;let h=-a*Wi.dot(Gc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xe=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,d,f,p,y,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,d,f,p,y,g)}set(e,t,n,s,r,o,a,c,l,h,u,d,f,p,y,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/$s.setFromMatrixColumn(e,0).length(),r=1/$s.setFromMatrixColumn(e,1).length(),o=1/$s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,p=a*h,y=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+p*l,t[5]=d-y*l,t[9]=-a*c,t[2]=y-d*l,t[6]=p+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,p=l*h,y=l*u;t[0]=d+y*a,t[4]=p*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=y+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,p=l*h,y=l*u;t[0]=d-y*a,t[4]=-o*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=y-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,p=a*h,y=a*u;t[0]=c*h,t[4]=p*l-f,t[8]=d*l+y,t[1]=c*u,t[5]=y*l+d,t[9]=f*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,p=a*c,y=a*l;t[0]=c*h,t[4]=y-d*u,t[8]=p*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+p,t[10]=d-y*u}else if(e.order==="XZY"){let d=o*c,f=o*l,p=a*c,y=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+y,t[5]=o*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Q0,e,eg)}lookAt(e,t,n){let s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Xi.crossVectors(n,En),Xi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Xi.crossVectors(n,En)),Xi.normalize(),Ko.crossVectors(En,Xi),s[0]=Xi.x,s[4]=Ko.x,s[8]=En.x,s[1]=Xi.y,s[5]=Ko.y,s[9]=En.y,s[2]=Xi.z,s[6]=Ko.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],y=n[6],g=n[10],m=n[14],_=n[3],b=n[7],v=n[11],N=n[15],C=s[0],L=s[4],D=s[8],E=s[12],w=s[1],U=s[5],F=s[9],H=s[13],K=s[2],J=s[6],j=s[10],ae=s[14],W=s[3],x=s[7],M=s[11],B=s[15];return r[0]=o*C+a*w+c*K+l*W,r[4]=o*L+a*U+c*J+l*x,r[8]=o*D+a*F+c*j+l*M,r[12]=o*E+a*H+c*ae+l*B,r[1]=h*C+u*w+d*K+f*W,r[5]=h*L+u*U+d*J+f*x,r[9]=h*D+u*F+d*j+f*M,r[13]=h*E+u*H+d*ae+f*B,r[2]=p*C+y*w+g*K+m*W,r[6]=p*L+y*U+g*J+m*x,r[10]=p*D+y*F+g*j+m*M,r[14]=p*E+y*H+g*ae+m*B,r[3]=_*C+b*w+v*K+N*W,r[7]=_*L+b*U+v*J+N*x,r[11]=_*D+b*F+v*j+N*M,r[15]=_*E+b*H+v*ae+N*B,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],y=e[7],g=e[11],m=e[15];return p*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+y*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+g*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+m*(-s*a*h-t*c*u+t*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],y=e[13],g=e[14],m=e[15],_=u*g*l-y*d*l+y*c*f-a*g*f-u*c*m+a*d*m,b=p*d*l-h*g*l-p*c*f+o*g*f+h*c*m-o*d*m,v=h*y*l-p*u*l+p*a*f-o*y*f-h*a*m+o*u*m,N=p*u*c-h*y*c-p*a*d+o*y*d+h*a*g-o*u*g,C=t*_+n*b+s*v+r*N;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/C;return e[0]=_*L,e[1]=(y*d*r-u*g*r-y*s*f+n*g*f+u*s*m-n*d*m)*L,e[2]=(a*g*r-y*c*r+y*s*l-n*g*l-a*s*m+n*c*m)*L,e[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*L,e[4]=b*L,e[5]=(h*g*r-p*d*r+p*s*f-t*g*f-h*s*m+t*d*m)*L,e[6]=(p*c*r-o*g*r-p*s*l+t*g*l+o*s*m-t*c*m)*L,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*f+t*c*f)*L,e[8]=v*L,e[9]=(p*u*r-h*y*r-p*n*f+t*y*f+h*n*m-t*u*m)*L,e[10]=(o*y*r-p*a*r+p*n*l-t*y*l-o*n*m+t*a*m)*L,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*L,e[12]=N*L,e[13]=(h*y*s-p*u*s+p*n*d-t*y*d-h*n*g+t*u*g)*L,e[14]=(p*a*s-o*y*s-p*n*c+t*y*c+o*n*g-t*a*g)*L,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*d+t*a*d)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,p=r*u,y=o*h,g=o*u,m=a*u,_=c*l,b=c*h,v=c*u,N=n.x,C=n.y,L=n.z;return s[0]=(1-(y+m))*N,s[1]=(f+v)*N,s[2]=(p-b)*N,s[3]=0,s[4]=(f-v)*C,s[5]=(1-(d+m))*C,s[6]=(g+_)*C,s[7]=0,s[8]=(p+b)*L,s[9]=(g-_)*L,s[10]=(1-(d+y))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=$s.set(s[0],s[1],s[2]).length(),o=$s.set(s[4],s[5],s[6]).length(),a=$s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Wn.copy(this);let l=1/r,h=1/o,u=1/a;return Wn.elements[0]*=l,Wn.elements[1]*=l,Wn.elements[2]*=l,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=u,Wn.elements[9]*=u,Wn.elements[10]*=u,t.setFromRotationMatrix(Wn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=wi){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),f,p;if(a===wi)f=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Ia)f=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=wi){let c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(o-r),d=(t+e)*l,f=(n+s)*h,p,y;if(a===wi)p=(o+r)*u,y=-2*u;else if(a===Ia)p=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=y,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},$s=new P,Wn=new Xe,Q0=new P(0,0,0),eg=new P(1,1,1),Xi=new P,Ko=new P,En=new P,Nd=new Xe,Od=new Ct,jt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Nd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Od.setFromEuler(this),this.setFromQuaternion(Od,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jt.DEFAULT_ORDER="XYZ";vo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},tg=0,Fd=new P,Zs=new Ct,gi=new Xe,Jo=new P,Qr=new P,ng=new P,ig=new Ct,Bd=new P(1,0,0),kd=new P(0,1,0),Hd=new P(0,0,1),zd={type:"added"},sg={type:"removed"},Ks={type:"childadded",child:null},Vc={type:"childremoved",child:null},It=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=Un(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new jt,n=new Ct,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new Ke}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(Bd,e)}rotateY(e){return this.rotateOnAxis(kd,e)}rotateZ(e){return this.rotateOnAxis(Hd,e)}translateOnAxis(e,t){return Fd.copy(e).applyQuaternion(this.quaternion),this.position.add(Fd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bd,e)}translateY(e){return this.translateOnAxis(kd,e)}translateZ(e){return this.translateOnAxis(Hd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Jo.copy(e):Jo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Qr,Jo,this.up):gi.lookAt(Jo,Qr,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),Zs.setFromRotationMatrix(gi),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zd),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sg),Vc.child=e,this.dispatchEvent(Vc),Vc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zd),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,e,ng),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,ig,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};It.DEFAULT_UP=new P(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Xn=new P,yi=new P,Wc=new P,xi=new P,Js=new P,js=new P,Gd=new P,Xc=new P,qc=new P,Yc=new P,$c=new dt,Zc=new dt,Kc=new dt,Zi=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Xn.subVectors(e,t),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Xn.subVectors(s,t),yi.subVectors(n,t),Wc.subVectors(e,t);let o=Xn.dot(Xn),a=Xn.dot(yi),c=Xn.dot(Wc),l=yi.dot(yi),h=yi.dot(Wc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,p=(o*h-a*c)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,xi.x),c.addScaledVector(o,xi.y),c.addScaledVector(a,xi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return $c.setScalar(0),Zc.setScalar(0),Kc.setScalar(0),$c.fromBufferAttribute(e,t),Zc.fromBufferAttribute(e,n),Kc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector($c,r.x),o.addScaledVector(Zc,r.y),o.addScaledVector(Kc,r.z),o}static isFrontFacing(e,t,n,s){return Xn.subVectors(n,t),yi.subVectors(e,t),Xn.cross(yi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Xn.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Js.subVectors(s,n),js.subVectors(r,n),Xc.subVectors(e,n);let c=Js.dot(Xc),l=js.dot(Xc);if(c<=0&&l<=0)return t.copy(n);qc.subVectors(e,s);let h=Js.dot(qc),u=js.dot(qc);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Js,o);Yc.subVectors(e,r);let f=Js.dot(Yc),p=js.dot(Yc);if(p>=0&&f<=p)return t.copy(r);let y=f*l-c*p;if(y<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(js,a);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Gd.subVectors(r,s),a=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(Gd,a);let m=1/(g+y+d);return o=y*m,a=d*m,t.copy(n).addScaledVector(Js,o).addScaledVector(js,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},jo={h:0,s:0,l:0};Re=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=rt.workingColorSpace){if(e=Qh(e,1),t=Ht(t,0,1),n=Ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Jc(o,r,e+1/3),this.g=Jc(o,r,e),this.b=Jc(o,r,e-1/3)}return rt.toWorkingColorSpace(this,s),this}setStyle(e,t=ct){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ct){let n=rp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ct){return rt.fromWorkingColorSpace(Kt.copy(this),e),Math.round(Ht(Kt.r*255,0,255))*65536+Math.round(Ht(Kt.g*255,0,255))*256+Math.round(Ht(Kt.b*255,0,255))}getHexString(e=ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.fromWorkingColorSpace(Kt.copy(this),t);let n=Kt.r,s=Kt.g,r=Kt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.fromWorkingColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=ct){rt.fromWorkingColorSpace(Kt.copy(this),e);let t=Kt.r,n=Kt.g,s=Kt.b;return e!==ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(jo);let n=fo(qi.h,jo.h,t),s=fo(qi.s,jo.s,t),r=fo(qi.l,jo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kt=new Re;Re.NAMES=rp;rg=0,on=class extends Ti{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=Un(),this.name="",this.blending=fr,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gl,this.blendDst=yl,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vs,this.stencilZFail=Vs,this.stencilZPass=Vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fr&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==gl&&(n.blendSrc=this.blendSrc),this.blendDst!==yl&&(n.blendDst=this.blendDst),this.blendEquation!==Es&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==yr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Et=class extends on{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jt,this.combine=zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ot=new P,Qo=new Me,yt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ql,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qo.fromBufferAttribute(this,t),Qo.applyMatrix3(e),this.setXY(t,Qo.x,Qo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qn(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array),r=gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ql&&(e.usage=this.usage),e}},Da=class extends yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ua=class extends yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},it=class extends yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},og=0,Ln=new Xe,jc=new It,Qs=new P,Sn=new pn,eo=new pn,Vt=new P,Ut=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=Un(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sp(e)?Ua:Da)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,n){return Ln.makeTranslation(e,t,n),this.applyMatrix4(Ln),this}scale(e,t,n){return Ln.makeScale(e,t,n),this.applyMatrix4(Ln),this}lookAt(e){return jc.lookAt(e),jc.updateMatrix(),this.applyMatrix4(jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new it(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];eo.setFromBufferAttribute(a),this.morphTargetsRelative?(Vt.addVectors(Sn.min,eo.min),Sn.expandByPoint(Vt),Vt.addVectors(Sn.max,eo.max),Sn.expandByPoint(Vt)):(Sn.expandByPoint(eo.min),Sn.expandByPoint(eo.max))}Sn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Vt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Vt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Vt.fromBufferAttribute(a,l),c&&(Qs.fromBufferAttribute(e,l),Vt.add(Qs)),s=Math.max(s,n.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<n.count;D++)a[D]=new P,c[D]=new P;let l=new P,h=new P,u=new P,d=new Me,f=new Me,p=new Me,y=new P,g=new P;function m(D,E,w){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,w),d.fromBufferAttribute(r,D),f.fromBufferAttribute(r,E),p.fromBufferAttribute(r,w),h.sub(l),u.sub(l),f.sub(d),p.sub(d);let U=1/(f.x*p.y-p.x*f.y);isFinite(U)&&(y.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(U),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(U),a[D].add(y),a[E].add(y),a[w].add(y),c[D].add(g),c[E].add(g),c[w].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let D=0,E=_.length;D<E;++D){let w=_[D],U=w.start,F=w.count;for(let H=U,K=U+F;H<K;H+=3)m(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let b=new P,v=new P,N=new P,C=new P;function L(D){N.fromBufferAttribute(s,D),C.copy(N);let E=a[D];b.copy(E),b.sub(N.multiplyScalar(N.dot(E))).normalize(),v.crossVectors(C,E);let U=v.dot(c[D])<0?-1:1;o.setXYZW(D,b.x,b.y,b.z,U)}for(let D=0,E=_.length;D<E;++D){let w=_[D],U=w.start,F=w.count;for(let H=U,K=U+F;H<K;H+=3)L(e.getX(H+0)),L(e.getX(H+1)),L(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new P,r=new P,o=new P,a=new P,c=new P,l=new P,h=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),y=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,p=0;for(let y=0,g=c.length;y<g;y++){a.isInterleavedBufferAttribute?f=c[y]*a.data.stride+a.offset:f=c[y]*h;for(let m=0;m<h;m++)d[p++]=l[f++]}return new yt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vd=new Xe,_s=new As,ea=new Tn,Wd=new P,ta=new P,na=new P,ia=new P,Qc=new P,sa=new P,Xd=new P,ra=new P,$e=class extends It{constructor(e=new Ut,t=new Et){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){sa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Qc.fromBufferAttribute(u,e),o?sa.addScaledVector(Qc,h):sa.addScaledVector(Qc.sub(t),h))}t.add(sa)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(r),_s.copy(e.ray).recast(e.near),!(ea.containsPoint(_s.origin)===!1&&(_s.intersectSphere(ea,Wd)===null||_s.origin.distanceToSquared(Wd)>(e.far-e.near)**2))&&(Vd.copy(r).invert(),_s.copy(e.ray).applyMatrix4(Vd),!(n.boundingBox!==null&&_s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_s)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=d.length;p<y;p++){let g=d[p],m=o[g.materialIndex],_=Math.max(g.start,f.start),b=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,N=b;v<N;v+=3){let C=a.getX(v),L=a.getX(v+1),D=a.getX(v+2);s=oa(this,m,e,n,l,h,u,C,L,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){let _=a.getX(g),b=a.getX(g+1),v=a.getX(g+2);s=oa(this,o,e,n,l,h,u,_,b,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,y=d.length;p<y;p++){let g=d[p],m=o[g.materialIndex],_=Math.max(g.start,f.start),b=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,N=b;v<N;v+=3){let C=v,L=v+1,D=v+2;s=oa(this,m,e,n,l,h,u,C,L,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){let _=g,b=g+1,v=g+2;s=oa(this,o,e,n,l,h,u,_,b,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};je=class i extends Ut{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(u,2));function p(y,g,m,_,b,v,N,C,L,D,E){let w=v/L,U=N/D,F=v/2,H=N/2,K=C/2,J=L+1,j=D+1,ae=0,W=0,x=new P;for(let M=0;M<j;M++){let B=M*U-H;for(let te=0;te<J;te++){let we=te*w-F;x[y]=we*_,x[g]=B*b,x[m]=K,l.push(x.x,x.y,x.z),x[y]=0,x[g]=0,x[m]=C>0?1:-1,h.push(x.x,x.y,x.z),u.push(te/L),u.push(1-M/D),ae+=1}}for(let M=0;M<D;M++)for(let B=0;B<L;B++){let te=d+B+J*M,we=d+B+J*(M+1),Y=d+(B+1)+J*(M+1),ne=d+(B+1)+J*M;c.push(te,we,ne),c.push(we,Y,ne),W+=6}a.addGroup(f,W,E),f+=W,d+=ae}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};lg={clone:Sr,merge:sn},hg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ug=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends on{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hg,this.fragmentShader=ug,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sr(e.uniforms),this.uniformsGroups=cg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Na=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=wi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yi=new P,qd=new Me,Yd=new Me,Ft=class extends Na{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Er*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Er*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,qd,Yd),t.subVectors(Yd,qd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(uo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},er=-90,tr=1,ih=class extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ft(er,tr,e,t);s.layers=this.layers,this.add(s);let r=new Ft(er,tr,e,t);r.layers=this.layers,this.add(r);let o=new Ft(er,tr,e,t);o.layers=this.layers,this.add(o);let a=new Ft(er,tr,e,t);a.layers=this.layers,this.add(a);let c=new Ft(er,tr,e,t);c.layers=this.layers,this.add(c);let l=new Ft(er,tr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===wi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ia)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Oa=class extends Wt{constructor(e,t,n,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:xr,super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sh=class extends Ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Oa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:dn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new je(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:Sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:Ji});r.uniforms.tEquirect.value=t;let o=new $e(s,r),a=t.minFilter;return t.minFilter===ii&&(t.minFilter=dn),new ih(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},el=new P,dg=new P,fg=new Ke,Mi=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=el.subVectors(n,t).cross(dg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(el),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||fg.getNormalMatrix(e),s=this.coplanarPoint(el).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},vs=new Tn,aa=new P,Mo=class{constructor(e=new Mi,t=new Mi,n=new Mi,s=new Mi,r=new Mi,o=new Mi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wi){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],p=s[9],y=s[10],g=s[11],m=s[12],_=s[13],b=s[14],v=s[15];if(n[0].setComponents(c-r,d-l,g-f,v-m).normalize(),n[1].setComponents(c+r,d+l,g+f,v+m).normalize(),n[2].setComponents(c+o,d+h,g+p,v+_).normalize(),n[3].setComponents(c-o,d-h,g-p,v-_).normalize(),n[4].setComponents(c-a,d-u,g-y,v-b).normalize(),t===wi)n[5].setComponents(c+a,d+u,g+y,v+b).normalize();else if(t===Ia)n[5].setComponents(a,u,y,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(e){return vs.center.set(0,0,0),vs.radius=.7071067811865476,vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(aa.x=s.normal.x>0?e.max.x:e.min.x,aa.y=s.normal.y>0?e.max.y:e.min.y,aa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(aa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};qt=class i extends Ut{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,f=[],p=[],y=[],g=[];for(let m=0;m<h;m++){let _=m*d-o;for(let b=0;b<l;b++){let v=b*u-r;p.push(v,-_,0),y.push(0,0,1),g.push(b/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<a;_++){let b=_+l*m,v=_+l*(m+1),N=_+1+l*(m+1),C=_+1+l*m;f.push(b,v,C),f.push(v,N,C)}this.setIndex(f),this.setAttribute("position",new it(p,3)),this.setAttribute("normal",new it(y,3)),this.setAttribute("uv",new it(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},mg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,yg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_g=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,bg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Eg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ag=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Rg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Cg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ug=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ng=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Og=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Bg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,kg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Hg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,zg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xg="gl_FragColor = linearToOutputTexel( gl_FragColor );",qg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,$g=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Kg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,jg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ey=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ty=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ny=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,iy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ry=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,oy=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,ay=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,cy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ly=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uy=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dy=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,fy=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,py=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,my=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,gy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_y=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,My=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,by=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ey=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ty=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ay=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ry=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Iy=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Py=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ly=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Dy=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Uy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ny=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Oy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fy=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,By=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ky=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vy=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Wy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$y=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ky=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Jy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,jy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Qy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ex=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,nx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ix=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,sx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ox=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ax=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,cx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,lx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,fx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,px=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_x=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Mx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,bx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,wx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ax=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Rx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Cx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ix=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Px=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Dx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ux=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Nx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ox=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,kx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Vx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Wx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Yx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,tt={alphahash_fragment:mg,alphahash_pars_fragment:gg,alphamap_fragment:yg,alphamap_pars_fragment:xg,alphatest_fragment:_g,alphatest_pars_fragment:vg,aomap_fragment:Mg,aomap_pars_fragment:bg,batching_pars_vertex:wg,batching_vertex:Eg,begin_vertex:Sg,beginnormal_vertex:Tg,bsdfs:Ag,iridescence_fragment:Rg,bumpmap_pars_fragment:Cg,clipping_planes_fragment:Ig,clipping_planes_pars_fragment:Pg,clipping_planes_pars_vertex:Lg,clipping_planes_vertex:Dg,color_fragment:Ug,color_pars_fragment:Ng,color_pars_vertex:Og,color_vertex:Fg,common:Bg,cube_uv_reflection_fragment:kg,defaultnormal_vertex:Hg,displacementmap_pars_vertex:zg,displacementmap_vertex:Gg,emissivemap_fragment:Vg,emissivemap_pars_fragment:Wg,colorspace_fragment:Xg,colorspace_pars_fragment:qg,envmap_fragment:Yg,envmap_common_pars_fragment:$g,envmap_pars_fragment:Zg,envmap_pars_vertex:Kg,envmap_physical_pars_fragment:ay,envmap_vertex:Jg,fog_vertex:jg,fog_pars_vertex:Qg,fog_fragment:ey,fog_pars_fragment:ty,gradientmap_pars_fragment:ny,lightmap_pars_fragment:iy,lights_lambert_fragment:sy,lights_lambert_pars_fragment:ry,lights_pars_begin:oy,lights_toon_fragment:cy,lights_toon_pars_fragment:ly,lights_phong_fragment:hy,lights_phong_pars_fragment:uy,lights_physical_fragment:dy,lights_physical_pars_fragment:fy,lights_fragment_begin:py,lights_fragment_maps:my,lights_fragment_end:gy,logdepthbuf_fragment:yy,logdepthbuf_pars_fragment:xy,logdepthbuf_pars_vertex:_y,logdepthbuf_vertex:vy,map_fragment:My,map_pars_fragment:by,map_particle_fragment:wy,map_particle_pars_fragment:Ey,metalnessmap_fragment:Sy,metalnessmap_pars_fragment:Ty,morphinstance_vertex:Ay,morphcolor_vertex:Ry,morphnormal_vertex:Cy,morphtarget_pars_vertex:Iy,morphtarget_vertex:Py,normal_fragment_begin:Ly,normal_fragment_maps:Dy,normal_pars_fragment:Uy,normal_pars_vertex:Ny,normal_vertex:Oy,normalmap_pars_fragment:Fy,clearcoat_normal_fragment_begin:By,clearcoat_normal_fragment_maps:ky,clearcoat_pars_fragment:Hy,iridescence_pars_fragment:zy,opaque_fragment:Gy,packing:Vy,premultiplied_alpha_fragment:Wy,project_vertex:Xy,dithering_fragment:qy,dithering_pars_fragment:Yy,roughnessmap_fragment:$y,roughnessmap_pars_fragment:Zy,shadowmap_pars_fragment:Ky,shadowmap_pars_vertex:Jy,shadowmap_vertex:jy,shadowmask_pars_fragment:Qy,skinbase_vertex:ex,skinning_pars_vertex:tx,skinning_vertex:nx,skinnormal_vertex:ix,specularmap_fragment:sx,specularmap_pars_fragment:rx,tonemapping_fragment:ox,tonemapping_pars_fragment:ax,transmission_fragment:cx,transmission_pars_fragment:lx,uv_pars_fragment:hx,uv_pars_vertex:ux,uv_vertex:dx,worldpos_vertex:fx,background_vert:px,background_frag:mx,backgroundCube_vert:gx,backgroundCube_frag:yx,cube_vert:xx,cube_frag:_x,depth_vert:vx,depth_frag:Mx,distanceRGBA_vert:bx,distanceRGBA_frag:wx,equirect_vert:Ex,equirect_frag:Sx,linedashed_vert:Tx,linedashed_frag:Ax,meshbasic_vert:Rx,meshbasic_frag:Cx,meshlambert_vert:Ix,meshlambert_frag:Px,meshmatcap_vert:Lx,meshmatcap_frag:Dx,meshnormal_vert:Ux,meshnormal_frag:Nx,meshphong_vert:Ox,meshphong_frag:Fx,meshphysical_vert:Bx,meshphysical_frag:kx,meshtoon_vert:Hx,meshtoon_frag:zx,points_vert:Gx,points_frag:Vx,shadow_vert:Wx,shadow_frag:Xx,sprite_vert:qx,sprite_frag:Yx},Le={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},ni={basic:{uniforms:sn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:sn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Re(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:sn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:sn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:sn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Re(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:sn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:sn([Le.points,Le.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:sn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:sn([Le.common,Le.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:sn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:sn([Le.sprite,Le.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:sn([Le.common,Le.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:sn([Le.lights,Le.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};ni.physical={uniforms:sn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};ca={r:0,b:0,g:0},Ms=new jt,$x=new Xe;Tr=class extends Na{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ur=4,$d=[.125,.215,.35,.446,.526,.582],Ss=20,tl=new Tr,Zd=new Re,nl=null,il=0,sl=0,rl=!1,ws=(1+Math.sqrt(5))/2,nr=1/ws,Kd=[new P(-ws,nr,0),new P(ws,nr,0),new P(-nr,0,ws),new P(nr,0,ws),new P(0,ws,-nr),new P(0,ws,nr),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Fa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){nl=this._renderer.getRenderTarget(),il=this._renderer.getActiveCubeFace(),sl=this._renderer.getActiveMipmapLevel(),rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(nl,il,sl),this._renderer.xr.enabled=rl,e.scissorTest=!1,la(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xr||e.mapping===_r?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),nl=this._renderer.getRenderTarget(),il=this._renderer.getActiveCubeFace(),sl=this._renderer.getActiveMipmapLevel(),rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:Uo,format:Dn,colorSpace:Qt,depthBuffer:!1},s=Jd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=t_(r)),this._blurMaterial=n_(r,e,t)}return s}_compileMaterial(e){let t=new $e(this._lodPlanes[0],e);this._renderer.compile(t,tl)}_sceneToCubeUV(e,t,n,s){let a=new Ft(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Zd),h.toneMapping=ji,h.autoClear=!1;let f=new Et({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),p=new $e(new je,f),y=!1,g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,y=!0):(f.color.copy(Zd),y=!0);for(let m=0;m<6;m++){let _=m%3;_===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):_===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let b=this._cubeSize;la(s,_*b,m>2?b:0,b,b),h.setRenderTarget(s),y&&h.render(p,a),h.render(e,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===xr||e.mapping===_r;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new $e(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;la(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,tl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Kd[(s-r-1)%Kd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $e(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ss-1),y=r/p,g=isFinite(r)?1+Math.floor(h*y):Ss;g>Ss&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ss}`);let m=[],_=0;for(let L=0;L<Ss;++L){let D=L/y,E=Math.exp(-D*D/2);m.push(E),L===0?_+=E:L<g&&(_+=2*E)}for(let L=0;L<m.length;L++)m[L]=m[L]/_;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=p,d.mipInt.value=b-n;let v=this._sizeLods[s],N=3*v*(s>b-ur?s-b+ur:0),C=4*(this._cubeSize-v);la(t,N,C,3*v,2*v),c.setRenderTarget(t),c.render(u,tl)}};Ba=class extends Wt{constructor(e,t,n,s,r,o,a,c,l,h=pr){if(h!==pr&&h!==Mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===pr&&(n=Ts),n===void 0&&h===Mr&&(n=vr),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Jt,this.minFilter=c!==void 0?c:Jt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},cp=new Wt,ef=new Ba(1,1),lp=new La,hp=new nh,up=new Oa,tf=[],nf=[],sf=new Float32Array(16),rf=new Float32Array(9),of=new Float32Array(4);rh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=C_(t.type)}},oh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Z_(t.type)}},ah=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},ol=/(\w+)(\])?(\[|\.)?/g;gr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);K_(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};J_=37297,j_=0;lf=new Ke;ha=new P;av=/^[ \t]*#include +<([\w\d./]+)>/gm;cv=new Map;hv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;xv=0,lh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new hh(e),t.set(e,n)),n}},hh=class{constructor(e){this.id=xv++,this.code=e,this.usedTimes=0}};Sv=0;uh=class extends on{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=v0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dh=class extends on{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Cv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Iv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;Lv={[xl]:_l,[vl]:wl,[Ml]:El,[yr]:bl,[_l]:xl,[wl]:vl,[El]:Ml,[bl]:yr};fh=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},nt=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fv={type:"move"},po=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),m=this._getHandJoint(l,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Bv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Wt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mn({vertexShader:Bv,fragmentShader:kv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new qt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mh=class extends Ti{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,p=null,y=new ph,g=t.getContextAttributes(),m=null,_=null,b=[],v=[],N=new Me,C=null,L=new Ft;L.viewport=new dt;let D=new Ft;D.viewport=new dt;let E=[L,D],w=new fh,U=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ne=b[Y];return ne===void 0&&(ne=new po,b[Y]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Y){let ne=b[Y];return ne===void 0&&(ne=new po,b[Y]=ne),ne.getGripSpace()},this.getHand=function(Y){let ne=b[Y];return ne===void 0&&(ne=new po,b[Y]=ne),ne.getHandSpace()};function H(Y){let ne=v.indexOf(Y.inputSource);if(ne===-1)return;let ge=b[ne];ge!==void 0&&(ge.update(Y.inputSource,Y.frame,l||o),ge.dispatchEvent({type:Y.type,data:Y.inputSource}))}function K(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",J);for(let Y=0;Y<b.length;Y++){let ne=v[Y];ne!==null&&(v[Y]=null,b[Y].disconnect(ne))}U=null,F=null,y.reset(),e.setRenderTarget(m),f=null,d=null,u=null,s=null,_=null,we.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",K),s.addEventListener("inputsourceschange",J),g.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(N),s.renderState.layers===void 0){let ne={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Ai(f.framebufferWidth,f.framebufferHeight,{format:Dn,type:Si,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ne=null,ge=null,de=null;g.depth&&(de=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=g.stencil?Mr:pr,ge=g.stencil?vr:Ts);let Ie={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Ie),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Ai(d.textureWidth,d.textureHeight,{format:Dn,type:Si,depthTexture:new Ba(d.textureWidth,d.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),we.setContext(s),we.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function J(Y){for(let ne=0;ne<Y.removed.length;ne++){let ge=Y.removed[ne],de=v.indexOf(ge);de>=0&&(v[de]=null,b[de].disconnect(ge))}for(let ne=0;ne<Y.added.length;ne++){let ge=Y.added[ne],de=v.indexOf(ge);if(de===-1){for(let Ue=0;Ue<b.length;Ue++)if(Ue>=v.length){v.push(ge),de=Ue;break}else if(v[Ue]===null){v[Ue]=ge,de=Ue;break}if(de===-1)break}let Ie=b[de];Ie&&Ie.connect(ge)}}let j=new P,ae=new P;function W(Y,ne,ge){j.setFromMatrixPosition(ne.matrixWorld),ae.setFromMatrixPosition(ge.matrixWorld);let de=j.distanceTo(ae),Ie=ne.projectionMatrix.elements,Ue=ge.projectionMatrix.elements,z=Ie[14]/(Ie[10]-1),le=Ie[14]/(Ie[10]+1),G=(Ie[9]+1)/Ie[5],$=(Ie[9]-1)/Ie[5],I=(Ie[8]-1)/Ie[0],Ee=(Ue[8]+1)/Ue[0],fe=z*I,ve=z*Ee,ye=de/(-I+Ee),me=ye*-I;if(ne.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(me),Y.translateZ(ye),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ie[10]===-1)Y.projectionMatrix.copy(ne.projectionMatrix),Y.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let Ae=z+ye,R=le+ye,S=fe-me,T=ve+(de-me),V=G*le/R*Ae,k=$*le/R*Ae;Y.projectionMatrix.makePerspective(S,T,V,k,Ae,R),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function x(Y,ne){ne===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ne.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ne=Y.near,ge=Y.far;y.texture!==null&&(y.depthNear>0&&(ne=y.depthNear),y.depthFar>0&&(ge=y.depthFar)),w.near=D.near=L.near=ne,w.far=D.far=L.far=ge,(U!==w.near||F!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),U=w.near,F=w.far),L.layers.mask=Y.layers.mask|2,D.layers.mask=Y.layers.mask|4,w.layers.mask=L.layers.mask|D.layers.mask;let de=Y.parent,Ie=w.cameras;x(w,de);for(let Ue=0;Ue<Ie.length;Ue++)x(Ie[Ue],de);Ie.length===2?W(w,L,D):w.projectionMatrix.copy(L.projectionMatrix),M(Y,w,de)};function M(Y,ne,ge){ge===null?Y.matrix.copy(ne.matrixWorld):(Y.matrix.copy(ge.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ne.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ne.projectionMatrix),Y.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Er*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(w)};let B=null;function te(Y,ne){if(h=ne.getViewerPose(l||o),p=ne,h!==null){let ge=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let de=!1;ge.length!==w.cameras.length&&(w.cameras.length=0,de=!0);for(let Ue=0;Ue<ge.length;Ue++){let z=ge[Ue],le=null;if(f!==null)le=f.getViewport(z);else{let $=u.getViewSubImage(d,z);le=$.viewport,Ue===0&&(e.setRenderTargetTextures(_,$.colorTexture,d.ignoreDepthValues?void 0:$.depthStencilTexture),e.setRenderTarget(_))}let G=E[Ue];G===void 0&&(G=new Ft,G.layers.enable(Ue),G.viewport=new dt,E[Ue]=G),G.matrix.fromArray(z.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(z.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(le.x,le.y,le.width,le.height),Ue===0&&(w.matrix.copy(G.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),de===!0&&w.cameras.push(G)}let Ie=s.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")){let Ue=u.getDepthInformation(ge[0]);Ue&&Ue.isValid&&Ue.texture&&y.init(e,Ue,s.renderState)}}for(let ge=0;ge<b.length;ge++){let de=v[ge],Ie=b[ge];de!==null&&Ie!==void 0&&Ie.update(de,ne,l||o)}B&&B(Y,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),p=null}let we=new ap;we.setAnimationLoop(te),this.setAnimationLoop=function(Y){B=Y},this.dispose=function(){}}},bs=new jt,Hv=new Xe;bo=class{constructor(e={}){let{canvas:t=q0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),y=new Int32Array(4),g=null,m=null,_=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ct,this.toneMapping=ji,this.toneMappingExposure=1;let v=this,N=!1,C=0,L=0,D=null,E=-1,w=null,U=new dt,F=new dt,H=null,K=new Re(0),J=0,j=t.width,ae=t.height,W=1,x=null,M=null,B=new dt(0,0,j,ae),te=new dt(0,0,j,ae),we=!1,Y=new Mo,ne=!1,ge=!1,de=new Xe,Ie=new Xe,Ue=new P,z=new dt,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},G=!1;function $(){return D===null?W:1}let I=n;function Ee(A,q){return t.getContext(A,q)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${kh}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),I===null){let q="webgl2";if(I=Ee(q,A),I===null)throw Ee(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let fe,ve,ye,me,Ae,R,S,T,V,k,O,ie,se,he,Q,ee,pe,xe,be,ue,Te,Be,ot,X;function De(){fe=new s_(I),fe.init(),Be=new Ov(I,fe),ve=new jx(I,fe,e,Be),ye=new Dv(I,fe),ve.reverseDepthBuffer&&d&&ye.buffers.depth.setReversed(!0),me=new a_(I),Ae=new vv,R=new Nv(I,fe,ye,Ae,ve,Be,me),S=new e_(v),T=new i_(v),V=new pg(I),ot=new Kx(I,V),k=new r_(I,V,me,ot),O=new l_(I,k,V,me),be=new c_(I,ve,R),ee=new Qx(Ae),ie=new _v(v,S,T,fe,ve,ot,ee),se=new zv(v,Ae),he=new bv,Q=new Rv(fe),xe=new Zx(v,S,T,ye,O,f,c),pe=new Pv(v,O,ve),X=new Gv(I,me,ve,ye),ue=new Jx(I,fe,me),Te=new o_(I,fe,me),me.programs=ie.programs,v.capabilities=ve,v.extensions=fe,v.properties=Ae,v.renderLists=he,v.shadowMap=pe,v.state=ye,v.info=me}De();let ce=new mh(v,I);this.xr=ce,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let A=fe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=fe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(A){A!==void 0&&(W=A,this.setSize(j,ae,!1))},this.getSize=function(A){return A.set(j,ae)},this.setSize=function(A,q,re=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=A,ae=q,t.width=Math.floor(A*W),t.height=Math.floor(q*W),re===!0&&(t.style.width=A+"px",t.style.height=q+"px"),this.setViewport(0,0,A,q)},this.getDrawingBufferSize=function(A){return A.set(j*W,ae*W).floor()},this.setDrawingBufferSize=function(A,q,re){j=A,ae=q,W=re,t.width=Math.floor(A*re),t.height=Math.floor(q*re),this.setViewport(0,0,A,q)},this.getCurrentViewport=function(A){return A.copy(U)},this.getViewport=function(A){return A.copy(B)},this.setViewport=function(A,q,re,oe){A.isVector4?B.set(A.x,A.y,A.z,A.w):B.set(A,q,re,oe),ye.viewport(U.copy(B).multiplyScalar(W).round())},this.getScissor=function(A){return A.copy(te)},this.setScissor=function(A,q,re,oe){A.isVector4?te.set(A.x,A.y,A.z,A.w):te.set(A,q,re,oe),ye.scissor(F.copy(te).multiplyScalar(W).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(A){ye.setScissorTest(we=A)},this.setOpaqueSort=function(A){x=A},this.setTransparentSort=function(A){M=A},this.getClearColor=function(A){return A.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor.apply(xe,arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha.apply(xe,arguments)},this.clear=function(A=!0,q=!0,re=!0){let oe=0;if(A){let Z=!1;if(D!==null){let Ce=D.texture.format;Z=Ce===Kh||Ce===Zh||Ce===$h}if(Z){let Ce=D.texture.type,Oe=Ce===Si||Ce===Ts||Ce===xo||Ce===vr||Ce===Xh||Ce===qh,He=xe.getClearColor(),ze=xe.getClearAlpha(),Ze=He.r,et=He.g,Ge=He.b;Oe?(p[0]=Ze,p[1]=et,p[2]=Ge,p[3]=ze,I.clearBufferuiv(I.COLOR,0,p)):(y[0]=Ze,y[1]=et,y[2]=Ge,y[3]=ze,I.clearBufferiv(I.COLOR,0,y))}else oe|=I.COLOR_BUFFER_BIT}q&&(oe|=I.DEPTH_BUFFER_BIT),re&&(oe|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),he.dispose(),Q.dispose(),Ae.dispose(),S.dispose(),T.dispose(),O.dispose(),ot.dispose(),X.dispose(),ie.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",dd),ce.removeEventListener("sessionend",fd),gs.stop()};function _e(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function Fe(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;let A=me.autoReset,q=pe.enabled,re=pe.autoUpdate,oe=pe.needsUpdate,Z=pe.type;De(),me.autoReset=A,pe.enabled=q,pe.autoUpdate=re,pe.needsUpdate=oe,pe.type=Z}function Ne(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Qe(A){let q=A.target;q.removeEventListener("dispose",Qe),Nt(q)}function Nt(A){$t(A),Ae.remove(A)}function $t(A){let q=Ae.get(A).programs;q!==void 0&&(q.forEach(function(re){ie.releaseProgram(re)}),A.isShaderMaterial&&ie.releaseShaderCache(A))}this.renderBufferDirect=function(A,q,re,oe,Z,Ce){q===null&&(q=le);let Oe=Z.isMesh&&Z.matrixWorld.determinant()<0,He=Bm(A,q,re,oe,Z);ye.setMaterial(oe,Oe);let ze=re.index,Ze=1;if(oe.wireframe===!0){if(ze=k.getWireframeAttribute(re),ze===void 0)return;Ze=2}let et=re.drawRange,Ge=re.attributes.position,lt=et.start*Ze,wt=(et.start+et.count)*Ze;Ce!==null&&(lt=Math.max(lt,Ce.start*Ze),wt=Math.min(wt,(Ce.start+Ce.count)*Ze)),ze!==null?(lt=Math.max(lt,0),wt=Math.min(wt,ze.count)):Ge!=null&&(lt=Math.max(lt,0),wt=Math.min(wt,Ge.count));let Tt=wt-lt;if(Tt<0||Tt===1/0)return;ot.setup(Z,oe,He,re,ze);let un,ft=ue;if(ze!==null&&(un=V.get(ze),ft=Te,ft.setIndex(un)),Z.isMesh)oe.wireframe===!0?(ye.setLineWidth(oe.wireframeLinewidth*$()),ft.setMode(I.LINES)):ft.setMode(I.TRIANGLES);else if(Z.isLine){let Ve=oe.linewidth;Ve===void 0&&(Ve=1),ye.setLineWidth(Ve*$()),Z.isLineSegments?ft.setMode(I.LINES):Z.isLineLoop?ft.setMode(I.LINE_LOOP):ft.setMode(I.LINE_STRIP)}else Z.isPoints?ft.setMode(I.POINTS):Z.isSprite&&ft.setMode(I.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)ft.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(fe.get("WEBGL_multi_draw"))ft.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Ve=Z._multiDrawStarts,fi=Z._multiDrawCounts,pt=Z._multiDrawCount,Gn=ze?V.get(ze).bytesPerElement:1,Gs=Ae.get(oe).currentProgram.getUniforms();for(let wn=0;wn<pt;wn++)Gs.setValue(I,"_gl_DrawID",wn),ft.render(Ve[wn]/Gn,fi[wn])}else if(Z.isInstancedMesh)ft.renderInstances(lt,Tt,Z.count);else if(re.isInstancedBufferGeometry){let Ve=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,fi=Math.min(re.instanceCount,Ve);ft.renderInstances(lt,Tt,fi)}else ft.render(lt,Tt)};function mt(A,q,re){A.transparent===!0&&A.side===bt&&A.forceSinglePass===!1?(A.side=fn,A.needsUpdate=!0,Wo(A,q,re),A.side=si,A.needsUpdate=!0,Wo(A,q,re),A.side=bt):Wo(A,q,re)}this.compile=function(A,q,re=null){re===null&&(re=A),m=Q.get(re),m.init(q),b.push(m),re.traverseVisible(function(Z){Z.isLight&&Z.layers.test(q.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),A!==re&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test(q.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),m.setupLights();let oe=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Ce=Z.material;if(Ce)if(Array.isArray(Ce))for(let Oe=0;Oe<Ce.length;Oe++){let He=Ce[Oe];mt(He,re,Z),oe.add(He)}else mt(Ce,re,Z),oe.add(Ce)}),b.pop(),m=null,oe},this.compileAsync=function(A,q,re=null){let oe=this.compile(A,q,re);return new Promise(Z=>{function Ce(){if(oe.forEach(function(Oe){Ae.get(Oe).currentProgram.isReady()&&oe.delete(Oe)}),oe.size===0){Z(A);return}setTimeout(Ce,10)}fe.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let zn=null;function di(A){zn&&zn(A)}function dd(){gs.stop()}function fd(){gs.start()}let gs=new ap;gs.setAnimationLoop(di),typeof self<"u"&&gs.setContext(self),this.setAnimationLoop=function(A){zn=A,ce.setAnimationLoop(A),A===null?gs.stop():gs.start()},ce.addEventListener("sessionstart",dd),ce.addEventListener("sessionend",fd),this.render=function(A,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(q),q=ce.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,q,D),m=Q.get(A,b.length),m.init(q),b.push(m),Ie.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Y.setFromProjectionMatrix(Ie),ge=this.localClippingEnabled,ne=ee.init(this.clippingPlanes,ge),g=he.get(A,_.length),g.init(),_.push(g),ce.enabled===!0&&ce.isPresenting===!0){let Ce=v.xr.getDepthSensingMesh();Ce!==null&&Dc(Ce,q,-1/0,v.sortObjects)}Dc(A,q,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(x,M),G=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,G&&xe.addToRenderList(g,A),this.info.render.frame++,ne===!0&&ee.beginShadows();let re=m.state.shadowsArray;pe.render(re,A,q),ne===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let oe=g.opaque,Z=g.transmissive;if(m.setupLights(),q.isArrayCamera){let Ce=q.cameras;if(Z.length>0)for(let Oe=0,He=Ce.length;Oe<He;Oe++){let ze=Ce[Oe];md(oe,Z,A,ze)}G&&xe.render(A);for(let Oe=0,He=Ce.length;Oe<He;Oe++){let ze=Ce[Oe];pd(g,A,ze,ze.viewport)}}else Z.length>0&&md(oe,Z,A,q),G&&xe.render(A),pd(g,A,q);D!==null&&(R.updateMultisampleRenderTarget(D),R.updateRenderTargetMipmap(D)),A.isScene===!0&&A.onAfterRender(v,A,q),ot.resetDefaultState(),E=-1,w=null,b.pop(),b.length>0?(m=b[b.length-1],ne===!0&&ee.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Dc(A,q,re,oe){if(A.visible===!1)return;if(A.layers.test(q.layers)){if(A.isGroup)re=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(q);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Y.intersectsSprite(A)){oe&&z.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ie);let Oe=O.update(A),He=A.material;He.visible&&g.push(A,Oe,He,re,z.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Y.intersectsObject(A))){let Oe=O.update(A),He=A.material;if(oe&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),z.copy(A.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),z.copy(Oe.boundingSphere.center)),z.applyMatrix4(A.matrixWorld).applyMatrix4(Ie)),Array.isArray(He)){let ze=Oe.groups;for(let Ze=0,et=ze.length;Ze<et;Ze++){let Ge=ze[Ze],lt=He[Ge.materialIndex];lt&&lt.visible&&g.push(A,Oe,lt,re,z.z,Ge)}}else He.visible&&g.push(A,Oe,He,re,z.z,null)}}let Ce=A.children;for(let Oe=0,He=Ce.length;Oe<He;Oe++)Dc(Ce[Oe],q,re,oe)}function pd(A,q,re,oe){let Z=A.opaque,Ce=A.transmissive,Oe=A.transparent;m.setupLightsView(re),ne===!0&&ee.setGlobalState(v.clippingPlanes,re),oe&&ye.viewport(U.copy(oe)),Z.length>0&&Vo(Z,q,re),Ce.length>0&&Vo(Ce,q,re),Oe.length>0&&Vo(Oe,q,re),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function md(A,q,re,oe){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[oe.id]===void 0&&(m.state.transmissionRenderTarget[oe.id]=new Ai(1,1,{generateMipmaps:!0,type:fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float")?Uo:Si,minFilter:ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));let Ce=m.state.transmissionRenderTarget[oe.id],Oe=oe.viewport||U;Ce.setSize(Oe.z,Oe.w);let He=v.getRenderTarget();v.setRenderTarget(Ce),v.getClearColor(K),J=v.getClearAlpha(),J<1&&v.setClearColor(16777215,.5),v.clear(),G&&xe.render(re);let ze=v.toneMapping;v.toneMapping=ji;let Ze=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),m.setupLightsView(oe),ne===!0&&ee.setGlobalState(v.clippingPlanes,oe),Vo(A,re,oe),R.updateMultisampleRenderTarget(Ce),R.updateRenderTargetMipmap(Ce),fe.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let Ge=0,lt=q.length;Ge<lt;Ge++){let wt=q[Ge],Tt=wt.object,un=wt.geometry,ft=wt.material,Ve=wt.group;if(ft.side===bt&&Tt.layers.test(oe.layers)){let fi=ft.side;ft.side=fn,ft.needsUpdate=!0,gd(Tt,re,oe,un,ft,Ve),ft.side=fi,ft.needsUpdate=!0,et=!0}}et===!0&&(R.updateMultisampleRenderTarget(Ce),R.updateRenderTargetMipmap(Ce))}v.setRenderTarget(He),v.setClearColor(K,J),Ze!==void 0&&(oe.viewport=Ze),v.toneMapping=ze}function Vo(A,q,re){let oe=q.isScene===!0?q.overrideMaterial:null;for(let Z=0,Ce=A.length;Z<Ce;Z++){let Oe=A[Z],He=Oe.object,ze=Oe.geometry,Ze=oe===null?Oe.material:oe,et=Oe.group;He.layers.test(re.layers)&&gd(He,q,re,ze,Ze,et)}}function gd(A,q,re,oe,Z,Ce){A.onBeforeRender(v,q,re,oe,Z,Ce),A.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(v,q,re,oe,A,Ce),Z.transparent===!0&&Z.side===bt&&Z.forceSinglePass===!1?(Z.side=fn,Z.needsUpdate=!0,v.renderBufferDirect(re,q,oe,Z,A,Ce),Z.side=si,Z.needsUpdate=!0,v.renderBufferDirect(re,q,oe,Z,A,Ce),Z.side=bt):v.renderBufferDirect(re,q,oe,Z,A,Ce),A.onAfterRender(v,q,re,oe,Z,Ce)}function Wo(A,q,re){q.isScene!==!0&&(q=le);let oe=Ae.get(A),Z=m.state.lights,Ce=m.state.shadowsArray,Oe=Z.state.version,He=ie.getParameters(A,Z.state,Ce,q,re),ze=ie.getProgramCacheKey(He),Ze=oe.programs;oe.environment=A.isMeshStandardMaterial?q.environment:null,oe.fog=q.fog,oe.envMap=(A.isMeshStandardMaterial?T:S).get(A.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&A.envMap===null?q.environmentRotation:A.envMapRotation,Ze===void 0&&(A.addEventListener("dispose",Qe),Ze=new Map,oe.programs=Ze);let et=Ze.get(ze);if(et!==void 0){if(oe.currentProgram===et&&oe.lightsStateVersion===Oe)return xd(A,He),et}else He.uniforms=ie.getUniforms(A),A.onBeforeCompile(He,v),et=ie.acquireProgram(He,ze),Ze.set(ze,et),oe.uniforms=He.uniforms;let Ge=oe.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ge.clippingPlanes=ee.uniform),xd(A,He),oe.needsLights=Hm(A),oe.lightsStateVersion=Oe,oe.needsLights&&(Ge.ambientLightColor.value=Z.state.ambient,Ge.lightProbe.value=Z.state.probe,Ge.directionalLights.value=Z.state.directional,Ge.directionalLightShadows.value=Z.state.directionalShadow,Ge.spotLights.value=Z.state.spot,Ge.spotLightShadows.value=Z.state.spotShadow,Ge.rectAreaLights.value=Z.state.rectArea,Ge.ltc_1.value=Z.state.rectAreaLTC1,Ge.ltc_2.value=Z.state.rectAreaLTC2,Ge.pointLights.value=Z.state.point,Ge.pointLightShadows.value=Z.state.pointShadow,Ge.hemisphereLights.value=Z.state.hemi,Ge.directionalShadowMap.value=Z.state.directionalShadowMap,Ge.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ge.spotShadowMap.value=Z.state.spotShadowMap,Ge.spotLightMatrix.value=Z.state.spotLightMatrix,Ge.spotLightMap.value=Z.state.spotLightMap,Ge.pointShadowMap.value=Z.state.pointShadowMap,Ge.pointShadowMatrix.value=Z.state.pointShadowMatrix),oe.currentProgram=et,oe.uniformsList=null,et}function yd(A){if(A.uniformsList===null){let q=A.currentProgram.getUniforms();A.uniformsList=gr.seqWithValue(q.seq,A.uniforms)}return A.uniformsList}function xd(A,q){let re=Ae.get(A);re.outputColorSpace=q.outputColorSpace,re.batching=q.batching,re.batchingColor=q.batchingColor,re.instancing=q.instancing,re.instancingColor=q.instancingColor,re.instancingMorph=q.instancingMorph,re.skinning=q.skinning,re.morphTargets=q.morphTargets,re.morphNormals=q.morphNormals,re.morphColors=q.morphColors,re.morphTargetsCount=q.morphTargetsCount,re.numClippingPlanes=q.numClippingPlanes,re.numIntersection=q.numClipIntersection,re.vertexAlphas=q.vertexAlphas,re.vertexTangents=q.vertexTangents,re.toneMapping=q.toneMapping}function Bm(A,q,re,oe,Z){q.isScene!==!0&&(q=le),R.resetTextureUnits();let Ce=q.fog,Oe=oe.isMeshStandardMaterial?q.environment:null,He=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Qt,ze=(oe.isMeshStandardMaterial?T:S).get(oe.envMap||Oe),Ze=oe.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,et=!!re.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),Ge=!!re.morphAttributes.position,lt=!!re.morphAttributes.normal,wt=!!re.morphAttributes.color,Tt=ji;oe.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Tt=v.toneMapping);let un=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,ft=un!==void 0?un.length:0,Ve=Ae.get(oe),fi=m.state.lights;if(ne===!0&&(ge===!0||A!==w)){let Pn=A===w&&oe.id===E;ee.setState(oe,A,Pn)}let pt=!1;oe.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==fi.state.version||Ve.outputColorSpace!==He||Z.isBatchedMesh&&Ve.batching===!1||!Z.isBatchedMesh&&Ve.batching===!0||Z.isBatchedMesh&&Ve.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Ve.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Ve.instancing===!1||!Z.isInstancedMesh&&Ve.instancing===!0||Z.isSkinnedMesh&&Ve.skinning===!1||!Z.isSkinnedMesh&&Ve.skinning===!0||Z.isInstancedMesh&&Ve.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ve.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ve.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ve.instancingMorph===!1&&Z.morphTexture!==null||Ve.envMap!==ze||oe.fog===!0&&Ve.fog!==Ce||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ee.numPlanes||Ve.numIntersection!==ee.numIntersection)||Ve.vertexAlphas!==Ze||Ve.vertexTangents!==et||Ve.morphTargets!==Ge||Ve.morphNormals!==lt||Ve.morphColors!==wt||Ve.toneMapping!==Tt||Ve.morphTargetsCount!==ft)&&(pt=!0):(pt=!0,Ve.__version=oe.version);let Gn=Ve.currentProgram;pt===!0&&(Gn=Wo(oe,q,Z));let Gs=!1,wn=!1,Zr=!1,At=Gn.getUniforms(),ti=Ve.uniforms;if(ye.useProgram(Gn.program)&&(Gs=!0,wn=!0,Zr=!0),oe.id!==E&&(E=oe.id,wn=!0),Gs||w!==A){ye.buffers.depth.getReversed()?(de.copy(A.projectionMatrix),$0(de),Z0(de),At.setValue(I,"projectionMatrix",de)):At.setValue(I,"projectionMatrix",A.projectionMatrix),At.setValue(I,"viewMatrix",A.matrixWorldInverse);let Hi=At.map.cameraPosition;Hi!==void 0&&Hi.setValue(I,Ue.setFromMatrixPosition(A.matrixWorld)),ve.logarithmicDepthBuffer&&At.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&At.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),w!==A&&(w=A,wn=!0,Zr=!0)}if(Z.isSkinnedMesh){At.setOptional(I,Z,"bindMatrix"),At.setOptional(I,Z,"bindMatrixInverse");let Pn=Z.skeleton;Pn&&(Pn.boneTexture===null&&Pn.computeBoneTexture(),At.setValue(I,"boneTexture",Pn.boneTexture,R))}Z.isBatchedMesh&&(At.setOptional(I,Z,"batchingTexture"),At.setValue(I,"batchingTexture",Z._matricesTexture,R),At.setOptional(I,Z,"batchingIdTexture"),At.setValue(I,"batchingIdTexture",Z._indirectTexture,R),At.setOptional(I,Z,"batchingColorTexture"),Z._colorsTexture!==null&&At.setValue(I,"batchingColorTexture",Z._colorsTexture,R));let Kr=re.morphAttributes;if((Kr.position!==void 0||Kr.normal!==void 0||Kr.color!==void 0)&&be.update(Z,re,Gn),(wn||Ve.receiveShadow!==Z.receiveShadow)&&(Ve.receiveShadow=Z.receiveShadow,At.setValue(I,"receiveShadow",Z.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(ti.envMap.value=ze,ti.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&q.environment!==null&&(ti.envMapIntensity.value=q.environmentIntensity),wn&&(At.setValue(I,"toneMappingExposure",v.toneMappingExposure),Ve.needsLights&&km(ti,Zr),Ce&&oe.fog===!0&&se.refreshFogUniforms(ti,Ce),se.refreshMaterialUniforms(ti,oe,W,ae,m.state.transmissionRenderTarget[A.id]),gr.upload(I,yd(Ve),ti,R)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(gr.upload(I,yd(Ve),ti,R),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&At.setValue(I,"center",Z.center),At.setValue(I,"modelViewMatrix",Z.modelViewMatrix),At.setValue(I,"normalMatrix",Z.normalMatrix),At.setValue(I,"modelMatrix",Z.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){let Pn=oe.uniformsGroups;for(let Hi=0,zi=Pn.length;Hi<zi;Hi++){let _d=Pn[Hi];X.update(_d,Gn),X.bind(_d,Gn)}}return Gn}function km(A,q){A.ambientLightColor.needsUpdate=q,A.lightProbe.needsUpdate=q,A.directionalLights.needsUpdate=q,A.directionalLightShadows.needsUpdate=q,A.pointLights.needsUpdate=q,A.pointLightShadows.needsUpdate=q,A.spotLights.needsUpdate=q,A.spotLightShadows.needsUpdate=q,A.rectAreaLights.needsUpdate=q,A.hemisphereLights.needsUpdate=q}function Hm(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(A,q,re){Ae.get(A.texture).__webglTexture=q,Ae.get(A.depthTexture).__webglTexture=re;let oe=Ae.get(A);oe.__hasExternalTextures=!0,oe.__autoAllocateDepthBuffer=re===void 0,oe.__autoAllocateDepthBuffer||fe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),oe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,q){let re=Ae.get(A);re.__webglFramebuffer=q,re.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(A,q=0,re=0){D=A,C=q,L=re;let oe=!0,Z=null,Ce=!1,Oe=!1;if(A){let ze=Ae.get(A);if(ze.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(I.FRAMEBUFFER,null),oe=!1;else if(ze.__webglFramebuffer===void 0)R.setupRenderTarget(A);else if(ze.__hasExternalTextures)R.rebindTextures(A,Ae.get(A.texture).__webglTexture,Ae.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ge=A.depthTexture;if(ze.__boundDepthTexture!==Ge){if(Ge!==null&&Ae.has(Ge)&&(A.width!==Ge.image.width||A.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(A)}}let Ze=A.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Oe=!0);let et=Ae.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(et[q])?Z=et[q][re]:Z=et[q],Ce=!0):A.samples>0&&R.useMultisampledRTT(A)===!1?Z=Ae.get(A).__webglMultisampledFramebuffer:Array.isArray(et)?Z=et[re]:Z=et,U.copy(A.viewport),F.copy(A.scissor),H=A.scissorTest}else U.copy(B).multiplyScalar(W).floor(),F.copy(te).multiplyScalar(W).floor(),H=we;if(ye.bindFramebuffer(I.FRAMEBUFFER,Z)&&oe&&ye.drawBuffers(A,Z),ye.viewport(U),ye.scissor(F),ye.setScissorTest(H),Ce){let ze=Ae.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+q,ze.__webglTexture,re)}else if(Oe){let ze=Ae.get(A.texture),Ze=q||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,ze.__webglTexture,re||0,Ze)}E=-1},this.readRenderTargetPixels=function(A,q,re,oe,Z,Ce,Oe){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=Ae.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Oe!==void 0&&(He=He[Oe]),He){ye.bindFramebuffer(I.FRAMEBUFFER,He);try{let ze=A.texture,Ze=ze.format,et=ze.type;if(!ve.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ve.textureTypeReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=A.width-oe&&re>=0&&re<=A.height-Z&&I.readPixels(q,re,oe,Z,Be.convert(Ze),Be.convert(et),Ce)}finally{let ze=D!==null?Ae.get(D).__webglFramebuffer:null;ye.bindFramebuffer(I.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(A,q,re,oe,Z,Ce,Oe){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=Ae.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Oe!==void 0&&(He=He[Oe]),He){let ze=A.texture,Ze=ze.format,et=ze.type;if(!ve.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ve.textureTypeReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=A.width-oe&&re>=0&&re<=A.height-Z){ye.bindFramebuffer(I.FRAMEBUFFER,He);let Ge=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ge),I.bufferData(I.PIXEL_PACK_BUFFER,Ce.byteLength,I.STREAM_READ),I.readPixels(q,re,oe,Z,Be.convert(Ze),Be.convert(et),0);let lt=D!==null?Ae.get(D).__webglFramebuffer:null;ye.bindFramebuffer(I.FRAMEBUFFER,lt);let wt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Y0(I,wt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ge),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Ce),I.deleteBuffer(Ge),I.deleteSync(wt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,q=null,re=0){A.isTexture!==!0&&(co("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,A=arguments[1]);let oe=Math.pow(2,-re),Z=Math.floor(A.image.width*oe),Ce=Math.floor(A.image.height*oe),Oe=q!==null?q.x:0,He=q!==null?q.y:0;R.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,re,0,0,Oe,He,Z,Ce),ye.unbindTexture()},this.copyTextureToTexture=function(A,q,re=null,oe=null,Z=0){A.isTexture!==!0&&(co("WebGLRenderer: copyTextureToTexture function signature has changed."),oe=arguments[0]||null,A=arguments[1],q=arguments[2],Z=arguments[3]||0,re=null);let Ce,Oe,He,ze,Ze,et,Ge,lt,wt,Tt=A.isCompressedTexture?A.mipmaps[Z]:A.image;re!==null?(Ce=re.max.x-re.min.x,Oe=re.max.y-re.min.y,He=re.isBox3?re.max.z-re.min.z:1,ze=re.min.x,Ze=re.min.y,et=re.isBox3?re.min.z:0):(Ce=Tt.width,Oe=Tt.height,He=Tt.depth||1,ze=0,Ze=0,et=0),oe!==null?(Ge=oe.x,lt=oe.y,wt=oe.z):(Ge=0,lt=0,wt=0);let un=Be.convert(q.format),ft=Be.convert(q.type),Ve;q.isData3DTexture?(R.setTexture3D(q,0),Ve=I.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(R.setTexture2DArray(q,0),Ve=I.TEXTURE_2D_ARRAY):(R.setTexture2D(q,0),Ve=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,q.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,q.unpackAlignment);let fi=I.getParameter(I.UNPACK_ROW_LENGTH),pt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Gn=I.getParameter(I.UNPACK_SKIP_PIXELS),Gs=I.getParameter(I.UNPACK_SKIP_ROWS),wn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Tt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Tt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ze),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ze),I.pixelStorei(I.UNPACK_SKIP_IMAGES,et);let Zr=A.isDataArrayTexture||A.isData3DTexture,At=q.isDataArrayTexture||q.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let ti=Ae.get(A),Kr=Ae.get(q),Pn=Ae.get(ti.__renderTarget),Hi=Ae.get(Kr.__renderTarget);ye.bindFramebuffer(I.READ_FRAMEBUFFER,Pn.__webglFramebuffer),ye.bindFramebuffer(I.DRAW_FRAMEBUFFER,Hi.__webglFramebuffer);for(let zi=0;zi<He;zi++)Zr&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ae.get(A).__webglTexture,Z,et+zi),A.isDepthTexture?(At&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ae.get(q).__webglTexture,Z,wt+zi),I.blitFramebuffer(ze,Ze,Ce,Oe,Ge,lt,Ce,Oe,I.DEPTH_BUFFER_BIT,I.NEAREST)):At?I.copyTexSubImage3D(Ve,Z,Ge,lt,wt+zi,ze,Ze,Ce,Oe):I.copyTexSubImage2D(Ve,Z,Ge,lt,wt+zi,ze,Ze,Ce,Oe);ye.bindFramebuffer(I.READ_FRAMEBUFFER,null),ye.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else At?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(Ve,Z,Ge,lt,wt,Ce,Oe,He,un,ft,Tt.data):q.isCompressedArrayTexture?I.compressedTexSubImage3D(Ve,Z,Ge,lt,wt,Ce,Oe,He,un,Tt.data):I.texSubImage3D(Ve,Z,Ge,lt,wt,Ce,Oe,He,un,ft,Tt):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Z,Ge,lt,Ce,Oe,un,ft,Tt.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Z,Ge,lt,Tt.width,Tt.height,un,Tt.data):I.texSubImage2D(I.TEXTURE_2D,Z,Ge,lt,Ce,Oe,un,ft,Tt);I.pixelStorei(I.UNPACK_ROW_LENGTH,fi),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,pt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Gn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Gs),I.pixelStorei(I.UNPACK_SKIP_IMAGES,wn),Z===0&&q.generateMipmaps&&I.generateMipmap(Ve),ye.unbindTexture()},this.copyTextureToTexture3D=function(A,q,re=null,oe=null,Z=0){return A.isTexture!==!0&&(co("WebGLRenderer: copyTextureToTexture3D function signature has changed."),re=arguments[0]||null,oe=arguments[1]||null,A=arguments[2],q=arguments[3],Z=arguments[4]||0),co('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,q,re,oe,Z)},this.initRenderTarget=function(A){Ae.get(A).__webglFramebuffer===void 0&&R.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?R.setTextureCube(A,0):A.isData3DTexture?R.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?R.setTexture2DArray(A,0):R.setTexture2D(A,0),ye.unbindTexture()},this.resetState=function(){C=0,L=0,D=null,ye.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}},Rs=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Re(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ar=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jt,this.environmentIntensity=1,this.environmentRotation=new jt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Rr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ql,this.updateRanges=[],this.version=0,this.uuid=Un()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},nn=new P,Cs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=qn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=qn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=qn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=qn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array),r=gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},wo=class extends on{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},to=new P,sr=new P,rr=new P,or=new Me,no=new Me,dp=new Xe,ua=new P,io=new P,da=new P,_f=new Me,al=new Me,vf=new Me,ka=class extends It{constructor(e=new wo){if(super(),this.isSprite=!0,this.type="Sprite",ir===void 0){ir=new Ut;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Rr(t,5);ir.setIndex([0,1,2,0,2,3]),ir.setAttribute("position",new Cs(n,3,0,!1)),ir.setAttribute("uv",new Cs(n,2,3,!1))}this.geometry=ir,this.material=e,this.center=new Me(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),sr.setFromMatrixScale(this.matrixWorld),dp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),rr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&sr.multiplyScalar(-rr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;fa(ua.set(-.5,-.5,0),rr,o,sr,s,r),fa(io.set(.5,-.5,0),rr,o,sr,s,r),fa(da.set(.5,.5,0),rr,o,sr,s,r),_f.set(0,0),al.set(1,0),vf.set(1,1);let a=e.ray.intersectTriangle(ua,io,da,!1,to);if(a===null&&(fa(io.set(-.5,.5,0),rr,o,sr,s,r),al.set(0,1),a=e.ray.intersectTriangle(ua,da,io,!1,to),a===null))return;let c=e.ray.origin.distanceTo(to);c<e.near||c>e.far||t.push({distance:c,point:to.clone(),uv:Zi.getInterpolation(to,ua,io,da,_f,al,vf,new Me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};Mf=new P,bf=new dt,wf=new dt,Vv=new P,Ef=new Xe,pa=new P,cl=new Tn,Sf=new Xe,ll=new As,Ha=class extends $e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ed,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new pn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,pa),this.boundingBox.expandByPoint(pa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Tn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,pa),this.boundingSphere.expandByPoint(pa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cl.copy(this.boundingSphere),cl.applyMatrix4(s),e.ray.intersectsSphere(cl)!==!1&&(Sf.copy(s).invert(),ll.copy(e.ray).applyMatrix4(Sf),!(this.boundingBox!==null&&ll.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ll)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ed?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===m0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;bf.fromBufferAttribute(s.attributes.skinIndex,e),wf.fromBufferAttribute(s.attributes.skinWeight,e),Mf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=wf.getComponent(r);if(o!==0){let a=bf.getComponent(r);Ef.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Vv.copy(Mf).applyMatrix4(Ef),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Eo=class extends It{constructor(){super(),this.isBone=!0,this.type="Bone"}},za=class extends Wt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Jt,h=Jt,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Tf=new Xe,Wv=new Xe,Cr=class i{constructor(e=[],t=[]){this.uuid=Un(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Wv;Tf.multiplyMatrices(a,t[r]),Tf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new za(t,e,e,Dn,Yn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Eo),this.bones.push(o),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Is=class extends yt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ar=new Xe,Af=new Xe,ma=[],Rf=new pn,Xv=new Xe,so=new $e,ro=new Tn,es=class extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Is(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Xv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ar),Rf.copy(e.boundingBox).applyMatrix4(ar),this.boundingBox.union(Rf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ar),ro.copy(e.boundingSphere).applyMatrix4(ar),this.boundingSphere.union(ro)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(so.geometry=this.geometry,so.material=this.material,so.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ro.copy(this.boundingSphere),ro.applyMatrix4(n),e.ray.intersectsSphere(ro)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ar),Af.multiplyMatrices(n,ar),so.matrixWorld=Af,so.raycast(e,ma);for(let o=0,a=ma.length;o<a;o++){let c=ma[o];c.instanceId=r,c.object=this,t.push(c)}ma.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Is(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new za(new Float32Array(s*this.count),s,this.count,Yh,Yn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},So=class extends on{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ga=new P,Va=new P,Cf=new Xe,oo=new As,ga=new Tn,hl=new P,If=new P,Ir=class extends It{constructor(e=new Ut,t=new So){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ga.fromBufferAttribute(t,s-1),Va.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ga.distanceTo(Va);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(s),ga.radius+=r,e.ray.intersectsSphere(ga)===!1)return;Cf.copy(s).invert(),oo.copy(e.ray).applyMatrix4(Cf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let y=f,g=p-1;y<g;y+=l){let m=h.getX(y),_=h.getX(y+1),b=ya(this,e,oo,c,m,_);b&&t.push(b)}if(this.isLineLoop){let y=h.getX(p-1),g=h.getX(f),m=ya(this,e,oo,c,y,g);m&&t.push(m)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let y=f,g=p-1;y<g;y+=l){let m=ya(this,e,oo,c,y,y+1);m&&t.push(m)}if(this.isLineLoop){let y=ya(this,e,oo,c,p-1,f);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Pf=new P,Lf=new P,Wa=class extends Ir{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Pf.fromBufferAttribute(t,s),Lf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Pf.distanceTo(Lf);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Xa=class extends Ir{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},To=class extends on{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Df=new Xe,gh=new As,xa=new Tn,_a=new P,qa=class extends It{constructor(e=new Ut,t=new To){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(s),xa.radius+=r,e.ray.intersectsSphere(xa)===!1)return;Df.copy(s).invert(),gh.copy(e.ray).applyMatrix4(Df);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let p=d,y=f;p<y;p++){let g=l.getX(p);_a.fromBufferAttribute(u,g),Uf(_a,g,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,y=f;p<y;p++)_a.fromBufferAttribute(u,p),Uf(_a,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};an=class extends Wt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Me:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new P,s=[],r=[],o=[],a=new P,c=new Xe;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ht(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ht(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ao=class extends Nn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},yh=class extends Ao{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};va=new P,ul=new tu,dl=new tu,fl=new tu,xh=class extends Nn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(va.subVectors(s[0],s[1]).add(s[0]),l=va);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(va.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=va),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),p<1e-4&&(p=y),g<1e-4&&(g=y),ul.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,p,y,g),dl.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,p,y,g),fl.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,p,y,g)}else this.curveType==="catmullrom"&&(ul.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),dl.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),fl.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(ul.calc(c),dl.calc(c),fl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Ya=class extends Nn{constructor(e=new Me,t=new Me,n=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(go(e,s.x,r.x,o.x,a.x),go(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_h=class extends Nn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(go(e,s.x,r.x,o.x,a.x),go(e,s.y,r.y,o.y,a.y),go(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$a=class extends Nn{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vh=class extends Nn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Za=class extends Nn{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(mo(e,s.x,r.x,o.x),mo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mh=class extends Nn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(mo(e,s.x,r.x,o.x),mo(e,s.y,r.y,o.y),mo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ka=class extends Nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Nf(a,c.x,l.x,h.x,u.x),Nf(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},bh=Object.freeze({__proto__:null,ArcCurve:yh,CatmullRomCurve3:xh,CubicBezierCurve:Ya,CubicBezierCurve3:_h,EllipseCurve:Ao,LineCurve:$a,LineCurve3:vh,QuadraticBezierCurve:Za,QuadraticBezierCurve3:Mh,SplineCurve:Ka}),wh=class extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new bh[s.type]().fromJSON(s))}return this}},Ro=class extends wh{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new $a(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Za(this.currentPoint.clone(),new Me(e,t),new Me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Ya(this.currentPoint.clone(),new Me(e,t),new Me(n,s),new Me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ka(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Ao(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ts=class i extends Ut{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ht(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new P,d=new Me,f=new P,p=new P,y=new P,g=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-g,f.z=m*0,y.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(y.x,y.y,y.z);break;default:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),c.push(f.x,f.y,f.z),y.copy(p)}for(let _=0;_<=t;_++){let b=n+_*h*s,v=Math.sin(b),N=Math.cos(b);for(let C=0;C<=e.length-1;C++){u.x=e[C].x*v,u.y=e[C].y,u.z=e[C].x*N,o.push(u.x,u.y,u.z),d.x=_/t,d.y=C/(e.length-1),a.push(d.x,d.y);let L=c[3*C+0]*v,D=c[3*C+1],E=c[3*C+0]*N;l.push(L,D,E)}}for(let _=0;_<t;_++)for(let b=0;b<e.length-1;b++){let v=b+_*e.length,N=v,C=v+e.length,L=v+e.length+1,D=v+1;r.push(N,C,D),r.push(L,D,C)}this.setIndex(r),this.setAttribute("position",new it(o,3)),this.setAttribute("uv",new it(a,2)),this.setAttribute("normal",new it(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},$n=class i extends ts{constructor(e=1,t=1,n=4,s=8){let r=new Ro;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},ri=class i extends Ut{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new P,h=new Me;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(a,3)),this.setAttribute("uv",new it(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},at=class i extends Ut{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,y=[],g=n/2,m=0;_(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(d,3)),this.setAttribute("uv",new it(f,2));function _(){let v=new P,N=new P,C=0,L=(t-e)/n;for(let D=0;D<=r;D++){let E=[],w=D/r,U=w*(t-e)+e;for(let F=0;F<=s;F++){let H=F/s,K=H*c+a,J=Math.sin(K),j=Math.cos(K);N.x=U*J,N.y=-w*n+g,N.z=U*j,u.push(N.x,N.y,N.z),v.set(J,L,j).normalize(),d.push(v.x,v.y,v.z),f.push(H,1-w),E.push(p++)}y.push(E)}for(let D=0;D<s;D++)for(let E=0;E<r;E++){let w=y[E][D],U=y[E+1][D],F=y[E+1][D+1],H=y[E][D+1];(e>0||E!==0)&&(h.push(w,U,H),C+=3),(t>0||E!==r-1)&&(h.push(U,F,H),C+=3)}l.addGroup(m,C,0),m+=C}function b(v){let N=p,C=new Me,L=new P,D=0,E=v===!0?e:t,w=v===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,g*w,0),d.push(0,w,0),f.push(.5,.5),p++;let U=p;for(let F=0;F<=s;F++){let K=F/s*c+a,J=Math.cos(K),j=Math.sin(K);L.x=E*j,L.y=g*w,L.z=E*J,u.push(L.x,L.y,L.z),d.push(0,w,0),C.x=J*.5+.5,C.y=j*.5*w+.5,f.push(C.x,C.y),p++}for(let F=0;F<s;F++){let H=N+F,K=U+F;v===!0?h.push(K,K+1,H):h.push(K+1,K,H),D+=3}l.addGroup(m,D,v===!0?1:2),m+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Pt=class i extends at{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ja=class i extends Ut{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new it(r,3)),this.setAttribute("normal",new it(r.slice(),3)),this.setAttribute("uv",new it(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let b=new P,v=new P,N=new P;for(let C=0;C<t.length;C+=3)f(t[C+0],b),f(t[C+1],v),f(t[C+2],N),c(b,v,N,_)}function c(_,b,v,N){let C=N+1,L=[];for(let D=0;D<=C;D++){L[D]=[];let E=_.clone().lerp(v,D/C),w=b.clone().lerp(v,D/C),U=C-D;for(let F=0;F<=U;F++)F===0&&D===C?L[D][F]=E:L[D][F]=E.clone().lerp(w,F/U)}for(let D=0;D<C;D++)for(let E=0;E<2*(C-D)-1;E++){let w=Math.floor(E/2);E%2===0?(d(L[D][w+1]),d(L[D+1][w]),d(L[D][w])):(d(L[D][w+1]),d(L[D+1][w+1]),d(L[D+1][w]))}}function l(_){let b=new P;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(_),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function h(){let _=new P;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let v=g(_)/2/Math.PI+.5,N=m(_)/Math.PI+.5;o.push(v,1-N)}p(),u()}function u(){for(let _=0;_<o.length;_+=6){let b=o[_+0],v=o[_+2],N=o[_+4],C=Math.max(b,v,N),L=Math.min(b,v,N);C>.9&&L<.1&&(b<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),N<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,b){let v=_*3;b.x=e[v+0],b.y=e[v+1],b.z=e[v+2]}function p(){let _=new P,b=new P,v=new P,N=new P,C=new Me,L=new Me,D=new Me;for(let E=0,w=0;E<r.length;E+=9,w+=6){_.set(r[E+0],r[E+1],r[E+2]),b.set(r[E+3],r[E+4],r[E+5]),v.set(r[E+6],r[E+7],r[E+8]),C.set(o[w+0],o[w+1]),L.set(o[w+2],o[w+3]),D.set(o[w+4],o[w+5]),N.copy(_).add(b).add(v).divideScalar(3);let U=g(N);y(C,w+0,_,U),y(L,w+2,b,U),y(D,w+4,v,U)}}function y(_,b,v,N){N<0&&_.x===1&&(o[b]=_.x-1),v.x===0&&v.z===0&&(o[b]=N/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Zn=class i extends Ja{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},oi=class extends Ro{constructor(e){super(e),this.uuid=Un(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ro().fromJSON(s))}return this}},Qv={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=fp(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,d,f;if(n&&(r=sM(i,e,r,t)),i.length>80*t){a=l=i[0],c=h=i[1];for(let p=t;p<s;p+=t)u=i[p],d=i[p+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return Co(r,o,t,a,c,f,0),o}};Qi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Ff(e),Bf(n,e);let o=e.length;t.forEach(Ff);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Bf(n,t[c]);let a=Qv.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};ja=class i extends Ut{constructor(e=new oi([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new it(s,3)),this.setAttribute("uv",new it(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:gM,b,v=!1,N,C,L,D;m&&(b=m.getSpacedPoints(h),v=!0,d=!1,N=m.computeFrenetFrames(h,!1),C=new P,L=new P,D=new P),d||(g=0,f=0,p=0,y=0);let E=a.extractPoints(l),w=E.shape,U=E.holes;if(!Qi.isClockWise(w)){w=w.reverse();for(let G=0,$=U.length;G<$;G++){let I=U[G];Qi.isClockWise(I)&&(U[G]=I.reverse())}}let H=Qi.triangulateShape(w,U),K=w;for(let G=0,$=U.length;G<$;G++){let I=U[G];w=w.concat(I)}function J(G,$,I){return $||console.error("THREE.ExtrudeGeometry: vec does not exist"),G.clone().addScaledVector($,I)}let j=w.length,ae=H.length;function W(G,$,I){let Ee,fe,ve,ye=G.x-$.x,me=G.y-$.y,Ae=I.x-G.x,R=I.y-G.y,S=ye*ye+me*me,T=ye*R-me*Ae;if(Math.abs(T)>Number.EPSILON){let V=Math.sqrt(S),k=Math.sqrt(Ae*Ae+R*R),O=$.x-me/V,ie=$.y+ye/V,se=I.x-R/k,he=I.y+Ae/k,Q=((se-O)*R-(he-ie)*Ae)/(ye*R-me*Ae);Ee=O+ye*Q-G.x,fe=ie+me*Q-G.y;let ee=Ee*Ee+fe*fe;if(ee<=2)return new Me(Ee,fe);ve=Math.sqrt(ee/2)}else{let V=!1;ye>Number.EPSILON?Ae>Number.EPSILON&&(V=!0):ye<-Number.EPSILON?Ae<-Number.EPSILON&&(V=!0):Math.sign(me)===Math.sign(R)&&(V=!0),V?(Ee=-me,fe=ye,ve=Math.sqrt(S)):(Ee=ye,fe=me,ve=Math.sqrt(S/2))}return new Me(Ee/ve,fe/ve)}let x=[];for(let G=0,$=K.length,I=$-1,Ee=G+1;G<$;G++,I++,Ee++)I===$&&(I=0),Ee===$&&(Ee=0),x[G]=W(K[G],K[I],K[Ee]);let M=[],B,te=x.concat();for(let G=0,$=U.length;G<$;G++){let I=U[G];B=[];for(let Ee=0,fe=I.length,ve=fe-1,ye=Ee+1;Ee<fe;Ee++,ve++,ye++)ve===fe&&(ve=0),ye===fe&&(ye=0),B[Ee]=W(I[Ee],I[ve],I[ye]);M.push(B),te=te.concat(B)}for(let G=0;G<g;G++){let $=G/g,I=f*Math.cos($*Math.PI/2),Ee=p*Math.sin($*Math.PI/2)+y;for(let fe=0,ve=K.length;fe<ve;fe++){let ye=J(K[fe],x[fe],Ee);de(ye.x,ye.y,-I)}for(let fe=0,ve=U.length;fe<ve;fe++){let ye=U[fe];B=M[fe];for(let me=0,Ae=ye.length;me<Ae;me++){let R=J(ye[me],B[me],Ee);de(R.x,R.y,-I)}}}let we=p+y;for(let G=0;G<j;G++){let $=d?J(w[G],te[G],we):w[G];v?(L.copy(N.normals[0]).multiplyScalar($.x),C.copy(N.binormals[0]).multiplyScalar($.y),D.copy(b[0]).add(L).add(C),de(D.x,D.y,D.z)):de($.x,$.y,0)}for(let G=1;G<=h;G++)for(let $=0;$<j;$++){let I=d?J(w[$],te[$],we):w[$];v?(L.copy(N.normals[G]).multiplyScalar(I.x),C.copy(N.binormals[G]).multiplyScalar(I.y),D.copy(b[G]).add(L).add(C),de(D.x,D.y,D.z)):de(I.x,I.y,u/h*G)}for(let G=g-1;G>=0;G--){let $=G/g,I=f*Math.cos($*Math.PI/2),Ee=p*Math.sin($*Math.PI/2)+y;for(let fe=0,ve=K.length;fe<ve;fe++){let ye=J(K[fe],x[fe],Ee);de(ye.x,ye.y,u+I)}for(let fe=0,ve=U.length;fe<ve;fe++){let ye=U[fe];B=M[fe];for(let me=0,Ae=ye.length;me<Ae;me++){let R=J(ye[me],B[me],Ee);v?de(R.x,R.y+b[h-1].y,b[h-1].x+I):de(R.x,R.y,u+I)}}}Y(),ne();function Y(){let G=s.length/3;if(d){let $=0,I=j*$;for(let Ee=0;Ee<ae;Ee++){let fe=H[Ee];Ie(fe[2]+I,fe[1]+I,fe[0]+I)}$=h+g*2,I=j*$;for(let Ee=0;Ee<ae;Ee++){let fe=H[Ee];Ie(fe[0]+I,fe[1]+I,fe[2]+I)}}else{for(let $=0;$<ae;$++){let I=H[$];Ie(I[2],I[1],I[0])}for(let $=0;$<ae;$++){let I=H[$];Ie(I[0]+j*h,I[1]+j*h,I[2]+j*h)}}n.addGroup(G,s.length/3-G,0)}function ne(){let G=s.length/3,$=0;ge(K,$),$+=K.length;for(let I=0,Ee=U.length;I<Ee;I++){let fe=U[I];ge(fe,$),$+=fe.length}n.addGroup(G,s.length/3-G,1)}function ge(G,$){let I=G.length;for(;--I>=0;){let Ee=I,fe=I-1;fe<0&&(fe=G.length-1);for(let ve=0,ye=h+g*2;ve<ye;ve++){let me=j*ve,Ae=j*(ve+1),R=$+Ee+me,S=$+fe+me,T=$+fe+Ae,V=$+Ee+Ae;Ue(R,S,T,V)}}}function de(G,$,I){c.push(G),c.push($),c.push(I)}function Ie(G,$,I){z(G),z($),z(I);let Ee=s.length/3,fe=_.generateTopUV(n,s,Ee-3,Ee-2,Ee-1);le(fe[0]),le(fe[1]),le(fe[2])}function Ue(G,$,I,Ee){z(G),z($),z(Ee),z($),z(I),z(Ee);let fe=s.length/3,ve=_.generateSideWallUV(n,s,fe-6,fe-3,fe-2,fe-1);le(ve[0]),le(ve[1]),le(ve[3]),le(ve[1]),le(ve[2]),le(ve[3])}function z(G){s.push(c[G*3+0]),s.push(c[G*3+1]),s.push(c[G*3+2])}function le(G){r.push(G.x),r.push(G.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return yM(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new bh[s.type]().fromJSON(s)),new i(n,e.options)}},gM={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new Me(r,o),new Me(a,c),new Me(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],y=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Me(o,1-c),new Me(l,1-u),new Me(d,1-p),new Me(y,1-m)]:[new Me(a,1-c),new Me(h,1-u),new Me(f,1-p),new Me(g,1-m)]}};ai=class i extends Ja{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Pr=class i extends Ut{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=e,d=(t-e)/s,f=new P,p=new Me;for(let y=0;y<=s;y++){for(let g=0;g<=n;g++){let m=r+g/n*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let y=0;y<s;y++){let g=y*(n+1);for(let m=0;m<n;m++){let _=m+g,b=_,v=_+n+1,N=_+n+2,C=_+1;a.push(b,v,C),a.push(v,N,C)}}this.setIndex(a),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(l,3)),this.setAttribute("uv",new it(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Lr=class i extends Ut{constructor(e=new oi([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new it(s,3)),this.setAttribute("normal",new it(r,3)),this.setAttribute("uv",new it(o,2));function l(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,p=d.holes;Qi.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let _=p[g];Qi.isClockWise(_)===!0&&(p[g]=_.reverse())}let y=Qi.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let _=p[g];f=f.concat(_)}for(let g=0,m=f.length;g<m;g++){let _=f[g];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let g=0,m=y.length;g<m;g++){let _=y[g],b=_[0]+u,v=_[1]+u,N=_[2]+u;n.push(b,v,N),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return xM(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};We=class i extends Ut{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new P,d=new P,f=[],p=[],y=[],g=[];for(let m=0;m<=n;m++){let _=[],b=m/n,v=0;m===0&&o===0?v=.5/t:m===n&&c===Math.PI&&(v=-.5/t);for(let N=0;N<=t;N++){let C=N/t;u.x=-e*Math.cos(s+C*r)*Math.sin(o+b*a),u.y=e*Math.cos(o+b*a),u.z=e*Math.sin(s+C*r)*Math.sin(o+b*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),g.push(C+v,1-b),_.push(l++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let b=h[m][_+1],v=h[m][_],N=h[m+1][_],C=h[m+1][_+1];(m!==0||o>0)&&f.push(b,v,C),(m!==n-1||c<Math.PI)&&f.push(v,N,C)}this.setIndex(f),this.setAttribute("position",new it(p,3)),this.setAttribute("normal",new it(y,3)),this.setAttribute("uv",new it(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},An=class i extends Ut{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new P,u=new P,d=new P;for(let f=0;f<=n;f++)for(let p=0;p<=s;p++){let y=p/s*r,g=f/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(y),u.y=(e+t*Math.cos(g))*Math.sin(y),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(p/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=s;p++){let y=(s+1)*f+p-1,g=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,_=(s+1)*f+p;o.push(y,g,_),o.push(g,m,_)}this.setIndex(o),this.setAttribute("position",new it(a,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Je=class extends on{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jh,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Rn=class extends Je{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ht(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ht=class extends on{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jh,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jt,this.combine=zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};ns=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Th=class extends ns{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lr,endingEnd:lr}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case hr:r=e,a=2*t-n;break;case Ca:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case hr:o=e,c=2*n-t;break;case Ca:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),y=p*p,g=y*p,m=-d*g+2*d*y-d*p,_=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*p+1,b=(-1-f)*g+(1.5+f)*y+.5*p,v=f*g-f*y;for(let N=0;N!==a;++N)r[N]=m*o[h+N]+_*o[l+N]+b*o[c+N]+v*o[u+N];return r}},Qa=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Ah=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},On=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wa(t,this.TimeBufferType),this.values=wa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wa(e.times,Array),values:wa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ah(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Th(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case br:t=this.InterpolantFactoryMethodDiscrete;break;case wr:t=this.InterpolantFactoryMethodLinear;break;case Uc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return wr;case this.InterpolantFactoryMethodSmooth:return Uc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&_M(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Uc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let y=t[u+p];if(y!==t[d+p]||y!==t[f+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=wr;is=class extends On{constructor(e,t,n){super(e,t,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=br;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;ec=class extends On{};ec.prototype.ValueTypeName="color";Ri=class extends On{};Ri.prototype.ValueTypeName="number";Rh=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Ct.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ci=class extends On{InterpolantFactoryMethodLinear(e){return new Rh(this.times,this.values,this.getValueSize(),e)}};Ci.prototype.ValueTypeName="quaternion";Ci.prototype.InterpolantFactoryMethodSmooth=void 0;ss=class extends On{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=br;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;Ii=class extends On{};Ii.prototype.ValueTypeName="vector";Dr=class{constructor(e="",t=-1,n=[],s=Jh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Un(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(bM(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(On.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=vM(c);c=kf(c,1,h),l=kf(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Ri(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,p,y){if(f.length!==0){let g=[],m=[];gp(f,g,m,p),g.length!==0&&y.push(new u(d,g,m))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let y=0;y<d[p].morphTargets.length;y++)f[d[p].morphTargets[y]]=-1;for(let y in f){let g=[],m=[];for(let _=0;_!==d[p].morphTargets.length;++_){let b=d[p];g.push(b.time),m.push(b.morphTarget===y?1:0)}s.push(new Ri(".morphTargetInfluence["+y+"]",g,m))}c=f.length*o}else{let f=".bones["+t[u].name+"]";n(Ii,f+".position",d,"pos",s),n(Ci,f+".quaternion",d,"rot",s),n(Ii,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};Ki={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ch=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}},wM=new Ch,Pi=class{constructor(e){this.manager=e!==void 0?e:wM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Pi.DEFAULT_MATERIAL_NAME="__DEFAULT";_i={},Ih=class extends Error{constructor(e,t){super(e),this.response=t}},Lo=class extends Pi{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ki.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(_i[e]!==void 0){_i[e].push({onLoad:t,onProgress:n,onError:s});return}_i[e]=[],_i[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=_i[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,y=0,g=new ReadableStream({start(m){_();function _(){u.read().then(({done:b,value:v})=>{if(b)m.close();else{y+=v.byteLength;let N=new ProgressEvent("progress",{lengthComputable:p,loaded:y,total:f});for(let C=0,L=h.length;C<L;C++){let D=h[C];D.onProgress&&D.onProgress(N)}m.enqueue(v),_()}},b=>{m.error(b)})}}});return new Response(g)}else throw new Ih(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(p=>f.decode(p))}}}).then(l=>{Ki.add(e,l);let h=_i[e];delete _i[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=_i[e];if(h===void 0)throw this.manager.itemError(e),l;delete _i[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}},Ph=class extends Pi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ki.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=_o("img");function c(){h(),Ki.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}},tc=class extends Pi{constructor(e){super(e)}load(e,t,n,s){let r=new Wt,o=new Ph(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ur=class extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},rs=class extends Ur{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},pl=new Xe,Hf=new P,zf=new P,Do=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mo,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Hf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hf),zf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zf),t.updateMatrixWorld(),pl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(pl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Lh=class extends Do{constructor(){super(new Ft(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Er*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},nc=class extends Ur{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Lh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Gf=new Xe,ao=new P,ml=new P,Dh=class extends Do{constructor(){super(new Ft(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Me(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ao.setFromMatrixPosition(e.matrixWorld),n.position.copy(ao),ml.copy(n.position),ml.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ml),n.updateMatrixWorld(),s.makeTranslation(-ao.x,-ao.y,-ao.z),Gf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gf)}},Kn=class extends Ur{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Dh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Uh=class extends Do{constructor(){super(new Tr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jn=class extends Ur{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new Uh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},os=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ic=class extends Pi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ki.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ki.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Ki.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Ki.add(e,c),r.manager.itemStart(e)}},Nh=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){Ct.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;Ct.multiplyQuaternionsFlat(e,o,e,t,e,n),Ct.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},nu="\\[\\]\\.:\\/",EM=new RegExp("["+nu+"]","g"),iu="[^"+nu+"]",SM="[^"+nu.replace("\\.","")+"]",TM=/((?:WC+[\/:])*)/.source.replace("WC",iu),AM=/(WCOD+)?/.source.replace("WCOD",SM),RM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",iu),CM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",iu),IM=new RegExp("^"+TM+AM+RM+CM+"$"),PM=["material","materials","bones","map"],Oh=class{constructor(e,t,n){let s=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(EM,"")}static parseTrackName(e){let t=IM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);PM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=Oh;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Fh=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:lr,endingEnd:lr};for(let l=0;l!==o;++l){let h=r[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=y0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case _0:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case Jh:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===x0;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===g0){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=hr,s.endingEnd=hr):(e?s.endingStart=this.zeroSlopeAtStart?hr:lr:s.endingStart=Ca,t?s.endingEnd=this.zeroSlopeAtEnd?hr:lr:s.endingEnd=Ca)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},LM=new Float32Array(1),sc=class extends Ti{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){let d=s[u],f=d.name,p=h[f];if(p!==void 0)++p.referenceCount,o[u]=p;else{if(p=o[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,c,f));continue}let y=t&&t._propertyBindings[u].binding.parsedPath;p=new Nh(Mt.create(n,f,y),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,c,f),o[u]=p}a[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Qa(new Float32Array(2),new Float32Array(2),1,LM),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?Dr.findByName(s,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Jh),c!==void 0){let u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let h=new Fh(this,o,t,n);return this._bindAction(h,l),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Dr.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},Vf=new Xe,rc=class{constructor(e,t,n=0,s=1/0){this.ray=new As(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new vo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vf),this}intersectObject(e,t=!0,n=[]){return Bh(e,this,n,t),n.sort(Wf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Bh(e[s],this,n,t);return n.sort(Wf),n}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:kh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=kh)});function li(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ut,l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=yp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let y=0;y<o[h].length;++y)f.push(o[h][y][d]);let p=yp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function yp(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new yt(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let y=h.getComponent(d,p);a.setComponent(d+u,p,y)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function su(i,e){if(e===np)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===No||e===ac){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===No)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var ru=Rt(()=>{ci()});function DM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function OM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Je({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:si})),i.DefaultMaterial}function Ds(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Li(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function FM(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function BM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function kM(i){let e,t=i.extensions&&i.extensions[st.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+cu(t.attributes):e=i.indices+":"+cu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+cu(i.targets[n]);return e}function cu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Du(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function HM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function GM(i,e,t){let n=e.attributes,s=new pn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new P(c[0],c[1],c[2]),new P(l[0],l[1],l[2])),a.normalized){let h=Du(Or[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new P,c=new P;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let y=Du(Or[d.componentType]);c.multiplyScalar(y)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Tn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Mp(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Lu[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return rt.workingColorSpace!==Qt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),Li(i,e),GM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?FM(i,e.targets,t):i})}var uc,st,lu,hu,uu,du,fu,pu,mu,gu,yu,xu,_u,vu,Mu,bu,wu,Eu,Su,Tu,bp,Oo,xp,Au,Ru,Cu,Iu,dc,UM,Pu,Fn,Or,_p,vp,ou,Lu,as,NM,au,zM,Uu,wp=Rt(()=>{ci();ru();uc=class extends Pi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new du(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new bu(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new Su(t)}),this.register(function(t){return new Tu(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=os.extractUrlBase(e);o=os.resolveURL(l,this.path)}else o=os.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Lo(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===bp){try{o[st.KHR_BINARY_GLTF]=new Au(e)}catch(u){s&&s(u);return}r=JSON.parse(o[st.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Uu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case st.KHR_MATERIALS_UNLIT:o[u]=new hu;break;case st.KHR_DRACO_MESH_COMPRESSION:o[u]=new Ru(r,this.dracoLoader);break;case st.KHR_TEXTURE_TRANSFORM:o[u]=new Cu;break;case st.KHR_MESH_QUANTIZATION:o[u]=new Iu;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};st={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},lu=class{constructor(e){this.parser=e,this.name=st.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Re(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Qt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Jn(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Kn(h),l.distance=u;break;case"spot":l=new nc(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Li(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},hu=class{constructor(){this.name=st.KHR_MATERIALS_UNLIT}getMaterialType(){return Et}extendParams(e,t,n){let s=[];e.color=new Re(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Qt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,ct))}return Promise.all(s)}},uu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},du=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Me(a,a)}return Promise.all(r)}},fu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},pu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},mu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Re(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Qt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,ct)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},gu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},yu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Re().setRGB(a[0],a[1],a[2],Qt),Promise.all(r)}},xu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},_u=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Re().setRGB(a[0],a[1],a[2],Qt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,ct)),Promise.all(r)}},vu=class{constructor(e){this.parser=e,this.name=st.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Mu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},bu=class{constructor(e){this.parser=e,this.name=st.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},wu=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Eu=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Su=class{constructor(e){this.name=st.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},Tu=class{constructor(e){this.name=st.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Fn.TRIANGLES&&l.mode!==Fn.TRIANGLE_STRIP&&l.mode!==Fn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let p of u){let y=new Xe,g=new P,m=new Ct,_=new P(1,1,1),b=new es(p.geometry,p.material,d);for(let v=0;v<d;v++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,v),c.SCALE&&_.fromBufferAttribute(c.SCALE,v),b.setMatrixAt(v,y.compose(g,m,_));for(let v in c)if(v==="_COLOR_0"){let N=c[v];b.instanceColor=new Is(N.array,N.itemSize,N.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&p.geometry.setAttribute(v,c[v]);It.prototype.copy.call(b,p),this.parser.assignFinalMaterial(b),f.push(b)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},bp="glTF",Oo=12,xp={JSON:1313821514,BIN:5130562},Au=class{constructor(e){this.name=st.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Oo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==bp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Oo,r=new DataView(e,Oo),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===xp.JSON){let l=new Uint8Array(e,Oo+o,a);this.content=n.decode(l)}else if(c===xp.BIN){let l=Oo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ru=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=st.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Lu[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Lu[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Or[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let p in f.attributes){let y=f.attributes[p],g=c[p];g!==void 0&&(y.normalized=g)}u(f)},a,l,Qt,d)})})}},Cu=class{constructor(){this.name=st.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Iu=class{constructor(){this.name=st.KHR_MESH_QUANTIZATION}},dc=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,p=e*l,y=p-l,g=-2*f+3*d,m=f-d,_=1-g,b=m-d+u;for(let v=0;v!==a;v++){let N=o[y+v+a],C=o[y+v+c]*h,L=o[p+v+a],D=o[p+v]*h;r[v]=_*N+b*C+g*L+m*D}return r}},UM=new Ct,Pu=class extends dc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return UM.fromArray(r).normalize().toArray(r),r}},Fn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Or={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},_p={9728:Jt,9729:dn,9984:Vh,9985:ho,9986:cr,9987:ii},vp={33071:bi,33648:yo,10497:rn},ou={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Lu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},as={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},NM={CUBICSPLINE:void 0,LINEAR:wr,STEP:br},au={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};zM=new Xe,Uu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new DM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new tc(this.options.manager):this.textureLoader=new ic(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Lo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Ds(r,a,s),Li(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[st.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(os.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=ou[s.type],a=Or[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new yt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=ou[s.type],l=Or[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,y,g;if(f&&f!==u){let m=Math.floor(d/f),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,b=t.cache.get(_);b||(y=new l(a,m*f,s.count*f/h),b=new Rr(y,f/h),t.cache.add(_,b)),g=new Cs(b,c,d%f/h,p)}else a===null?y=new l(s.count*c):y=new l(a,d,s.count*c),g=new yt(y,c,p);if(s.sparse!==void 0){let m=ou.SCALAR,_=Or[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,N=new _(o[1],b,s.sparse.count*m),C=new l(o[2],v,s.sparse.count*c);a!==null&&(g=new yt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let L=0,D=N.length;L<D;L++){let E=N[L];if(g.setX(E,C[L*c]),c>=2&&g.setY(E,C[L*c+1]),c>=3&&g.setZ(E,C[L*c+2]),c>=4&&g.setW(E,C[L*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=_p[d.magFilter]||dn,h.minFilter=_p[d.minFilter]||ii,h.wrapS=vp[d.wrapS]||rn,h.wrapT=vp[d.wrapT]||rn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Jt&&h.minFilter!==dn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let p=d;t.isImageBitmapLoader===!0&&(p=function(y){let g=new Wt(y);g.needsUpdate=!0,d(g)}),t.load(os.resolveURL(u,r.path),p,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Li(u,o),u.userData.mimeType=o.mimeType||HM(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[st.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[st.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[st.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new To,on.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new So,on.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Je}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[st.KHR_MATERIALS_UNLIT]){let u=s[st.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Re(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Qt),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,ct)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=bt);let h=r.alphaMode||au.OPAQUE;if(h===au.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===au.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Et&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Me(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Et&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Et){let u=r.emissiveFactor;a.emissive=new Re().setRGB(u[0],u[1],u[2],Qt)}return r.emissiveTexture!==void 0&&o!==Et&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,ct)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Li(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ds(s,u,r),u})}createUniqueName(e){let t=Mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[st.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Mp(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=kM(l),u=s[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[st.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Mp(new Ut,l,t),s[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?OM(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let y=h[f],g=o[f],m,_=l[f];if(g.mode===Fn.TRIANGLES||g.mode===Fn.TRIANGLE_STRIP||g.mode===Fn.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new Ha(y,_):new $e(y,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===Fn.TRIANGLE_STRIP?m.geometry=su(m.geometry,ac):g.mode===Fn.TRIANGLE_FAN&&(m.geometry=su(m.geometry,No));else if(g.mode===Fn.LINES)m=new Wa(y,_);else if(g.mode===Fn.LINE_STRIP)m=new Ir(y,_);else if(g.mode===Fn.LINE_LOOP)m=new Xa(y,_);else if(g.mode===Fn.POINTS)m=new qa(y,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&BM(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Li(m,r),g.extensions&&Ds(s,m,g),t.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Ds(s,u[0],r),u[0];let d=new nt;r.extensions&&Ds(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ft(Bt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Tr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Li(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let d=new Xe;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Cr(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],p=s.samplers[f.sampler],y=f.target,g=y.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,_=s.parameters!==void 0?s.parameters[p.output]:p.output;y.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",_)),l.push(p),h.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],y=u[3],g=u[4],m=[];for(let _=0,b=d.length;_<b;_++){let v=d[_],N=f[_],C=p[_],L=y[_],D=g[_];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let E=n._createAnimationTracks(v,N,C,L,D);if(E)for(let w=0;w<E.length;w++)m.push(E[w])}return new Dr(r,void 0,m)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,zM)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Eo:l.length>1?h=new nt:l.length===1?h=l[0]:h=new It,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Li(h,r),r.extensions&&Ds(n,h,r),r.matrix!==void 0){let u=new Xe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new nt;n.name&&(r.name=s.createUniqueName(n.name)),Li(r,n),n.extensions&&Ds(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof on||d instanceof Wt)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];as[r.path]===as.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(as[r.path]){case as.weights:l=Ri;break;case as.rotation:l=Ci;break;case as.position:case as.scale:l=Ii;break;default:switch(n.itemSize){case 1:l=Ri;break;case 2:case 3:default:l=Ii;break}break}let h=s.interpolation!==void 0?NM[s.interpolation]:wr,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let p=new l(c[d]+"."+as[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Du(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ci?Pu:dc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});function fc(i=1){let e=i>>>0,t=()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return{next:t,range:(n,s)=>n+(s-n)*t(),int:(n,s)=>n+Math.floor(t()*(s-n+1)),chance:n=>t()<n}}var Nu=Rt(()=>{});function Fr(i,e){let t=(e-i)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t}function Br(i,e,t){let n=Fr(i,e);return Math.abs(n)<=t?e:i+Math.sign(n)*t}function Ep(i,e,t,n,s,r=0){let o=Yt(s,i),a=cs(o);if(a>t+r)return!1;if(a<=r)return!0;let c=n/2+(r>0?Math.atan2(r,Math.max(a,.01)):0);return Math.abs(Fr(e,yn(o)))<=c}function Sp(i,e,t,n=0){return gn(i,t)<=e+n}var Yt,jn,Cn,cs,gn,ls,yn,pc,Ou,Fu=Rt(()=>{Yt=(i,e)=>({x:i.x-e.x,y:i.y-e.y}),jn=(i,e)=>({x:i.x+e.x,y:i.y+e.y}),Cn=(i,e)=>({x:i.x*e,y:i.y*e}),cs=i=>Math.hypot(i.x,i.y),gn=(i,e)=>Math.hypot(i.x-e.x,i.y-e.y),ls=i=>{let e=cs(i);return e>1e-9?{x:i.x/e,y:i.y/e}:{x:0,y:0}},yn=i=>Math.atan2(i.y,i.x),pc=i=>({x:Math.cos(i),y:Math.sin(i)}),Ou=i=>i*Math.PI/180});function Ap(i,e,t,n){let s=e.ai,r=e.def.ai,o=[...i.entities.values()].filter(a=>a.kind==="player"&&a.alive);switch(e.moving=!1,s.state){case"idle":{let a=o.find(c=>gn(c.pos,e.pos)<=r.aggroRadius);if(a){s.state="alert",s.timer=r.noticeDelay,i.addThreat(e,a,1),e.targetId=a.id,e.facing=yn(Yt(a.pos,e.pos)),n.emit("alert",{id:e.id,targetId:a.id});return}XM(i,e,t);return}case"alert":{let a=i.get(e.targetId);a&&a.alive&&(e.facing=Br(e.facing,yn(Yt(a.pos,e.pos)),8*t)),s.timer-=t,s.timer<=0&&n.engage(e);return}case"evade":{let a=Yt(e.spawn,e.pos),c=cs(a),l=e.def.stats.moveSpeed*r.evadeSpeedFactor*t;c<=l?(e.pos={...e.spawn},e.hp=e.maxHp,e.statuses={},e.cooldowns={},e.threat.clear(),e.targetId=null,s.state="idle",s.used={},s.timer=1.5,n.emit("evade_end",{id:e.id})):(e.pos=jn(e.pos,Cn(ls(a),l)),e.facing=yn(a),e.moving=!0);return}case"combat":WM(i,e,t,n,o);return;default:}}function Bu(i,e,t,n){e.ai.state="evade",e.cast=null,e.targetId=null,e.statuses={},e.threat.clear(),t.emit("evade_start",{id:e.id,reason:n})}function VM(i,e){if(i.has(e,"taunted")){let s=i.get(e.statuses.taunted.by);if(s&&s.alive)return s}let t=null,n=-1;for(let[s,r]of e.threat){let o=i.get(s);o&&o.alive&&r>n&&(t=o,n=r)}return t}function WM(i,e,t,n,s){let r=e.ai,o=e.def.ai;if(gn(e.pos,e.spawn)>o.leashRadius)return Bu(i,e,n,"leash");if(i.time-r.lastEngageAction>o.outOfReachEvadeTime)return Bu(i,e,n,"out_of_reach");for(let u of s)!e.threat.has(u.id)&&gn(u.pos,e.pos)<=o.aggroRadius&&i.addThreat(e,u,1);let a=VM(i,e);if(!a)return Bu(i,e,n,"no_target");if(e.targetId!==a.id&&(e.targetId=a.id,n.emit("target_change",{id:e.id,targetId:a.id})),i.ccd(e)||e.cast)return;let c=gn(e.pos,a.pos),l=yn(Yt(a.pos,e.pos));if(e.facing=Br(e.facing,l,6*t),i.time-r.lastAttackEnd>=o.minGapBetweenAttacks){let u=[...e.def.abilities].sort((d,f)=>(f.priority??0)-(d.priority??0));for(let d of u){if(i.cooldownLeft(e,d.id)>0)continue;let f=d.use??{};if(!(f.once&&r.used[d.id])&&!(f.belowHpPct!=null&&e.hp/e.maxHp>f.belowHpPct)&&!(f.minDistance!=null&&c<f.minDistance)&&!(f.maxDistance!=null&&c>f.maxDistance+a.radius)&&!(f.minFightTime!=null&&i.time-r.fightStart<f.minFightTime)&&!(d.aim==="target"&&Math.abs(Fr(e.facing,l))>.6)){r.used[d.id]=!0,e.facing=l,n.startCast(e,d);return}}}let h=o.meleeRange-.3;if(c>h){let u=e.def.stats.moveSpeed*(i.has(e,"enraged")?1.1:1),d=Math.min(u*t,c-h);e.pos=n.clampToBounds(jn(e.pos,Cn(pc(l),d))),e.moving=!0}}function XM(i,e,t){let n=e.ai,s=e.def.ai;if(!n.wanderTo){if(n.timer-=t,n.timer<=0){let c=i.rng.range(0,Math.PI*2),l=i.rng.range(.5,s.wanderRadius);n.wanderTo={x:e.spawn.x+Math.cos(c)*l,y:e.spawn.y+Math.sin(c)*l}}return}let r=Yt(n.wanderTo,e.pos),o=cs(r),a=e.def.stats.moveSpeed*s.wanderSpeedFactor*t;if(o<=a)e.pos={...n.wanderTo},n.wanderTo=null,n.timer=i.rng.range(...s.wanderPause);else{let c=jn(e.pos,Cn(ls(r),a));if(i.blocked&&i.blocked(c)){n.wanderTo=null,n.timer=i.rng.range(...s.wanderPause);return}e.pos=c,e.facing=Br(e.facing,yn(r),3*t),e.moving=!0}}var Rp=Rt(()=>{Fu()});function Cp({rules:i,classes:e={},mobs:t={},seed:n=1,bounds:s=null,obstacles:r=[]}){let o=fc(n),a=new Map,c=[],l=1,h={time:0,rules:i,classes:e,mobs:t,rng:o,entities:a,bounds:s,obstacles:r},u=(x,M={})=>c.push({t:mc(h.time),type:x,...M});h.emit=u,h.spawnPlayer=(x,M,B="Player")=>{let te=e[x];if(!te)throw new Error(`unknown class ${x}`);let we=d("player",te,M);return we.name=B,we.team="players",we.mana=te.stats.maxMana,we.maxMana=te.stats.maxMana,we.swing={timer:0,pending:null},we.gear=null,a.set(we.id,we),u("spawn",{id:we.id,kind:"player",def:te.id}),we.id},h.spawnMob=(x,M)=>{let B=t[x];if(!B)throw new Error(`unknown mob ${x}`);let te=d("mob",B,M);return te.name=B.name,te.team="enemies",te.threat=new Map,te.ai={state:"idle",timer:o.range(...B.ai.wanderPause),wanderTo:null,fightStart:0,lastAttackEnd:-99,lastEngageAction:0,used:{}},a.set(te.id,te),u("spawn",{id:te.id,kind:"mob",def:B.id}),te.id};function d(x,M,B){return{id:l++,kind:x,defId:M.id,def:M,pos:{...B},spawn:{...B},facing:Math.PI/2,radius:M.stats.radius??i.bodyRadius?.player??.5,hp:M.stats.maxHp,maxHp:M.stats.maxHp,mana:0,maxMana:0,alive:!0,cast:null,dash:null,queued:null,cooldowns:{},statuses:{},absorb:0,moveIntent:{x:0,y:0},moving:!1,targetId:null,lastCombat:-99,deadAt:null}}h.get=x=>a.get(x),h.drainEvents=()=>{let x=c;return c=[],x},h.has=(x,M)=>!!x.statuses[M]&&x.statuses[M].until>h.time,h.ccd=x=>[...ku].some(M=>h.has(x,M)),h.cooldownLeft=(x,M)=>Math.max(0,(x.cooldowns[M]??0)-h.time),h.inCombat=x=>h.time-x.lastCombat<i.outOfCombatDelay,h.abilityDef=(x,M)=>x.def.abilities.find(B=>B.id===M),h.hasGear=(x,M)=>!M||!x.gear||x.gear.includes(M),h.setGear=(x,M)=>{let B=a.get(x);B&&(B.gear=M?[...M]:null,u("gear",{id:x,gear:B.gear}))},h.giveGear=(x,M)=>{let B=a.get(x);B&&(B.gear&&!B.gear.includes(M)&&B.gear.push(M),u("gear",{id:x,gear:B.gear,added:M}))},h.autoAttackOf=x=>h.hasGear(x,x.def.autoAttack.requires)?x.def.autoAttack:x.def.unarmedAttack??null,h.speedMult=x=>h.has(x,"enraged")?x.statuses.enraged.speed:1,h.setMoveIntent=(x,M,B)=>{let te=a.get(x);if(!te)return;let we=Math.hypot(M,B);te.moveIntent=we>1?{x:M/we,y:B/we}:{x:M,y:B}},h.setTarget=(x,M)=>{let B=a.get(x);B&&(B.targetId=M)},h.useAbility=(x,M,B={})=>{let te=a.get(x);if(!te)return{ok:!1,reason:"no_entity"};let we=h.abilityDef(te,M);if(!we)return{ok:!1,reason:"unknown_ability"};let Y=f(te,we);if(Y==="busy"&&!B.fromQueue){let ne=te.dash?.2:Math.max(0,te.cast.endAt-h.time);if(ne<=qM)return te.queued={abilityId:M,until:h.time+ne+.1},{ok:!1,reason:"queued"}}return Y?(B.fromQueue||u("ability_fail",{id:x,ability:M,reason:Y}),{ok:!1,reason:Y}):(p(te,we),{ok:!0})};function f(x,M){if(!x.alive)return"dead";if(!h.hasGear(x,M.requires))return"locked";if(h.ccd(x))return"stunned";if(h.cooldownLeft(x,M.id)>0)return"cooldown";if((M.cost?.mana??0)>x.mana)return"mana";if(x.cast||x.dash)return"busy";let B=x.targetId?a.get(x.targetId):null,te=B&&B.alive&&B.team!==x.team;return M.requiresTarget&&!te?"no_target":M.requiresTarget&&gn(x.pos,B.pos)>M.range+B.radius?"range":null}h.canUse=(x,M)=>{let B=a.get(x);return f(B,h.abilityDef(B,M))};function p(x,M){let B=x.targetId?a.get(x.targetId):null,te=B&&B.alive&&B.team!==x.team;M.cost?.mana&&(x.mana-=M.cost.mana);let we=h.speedMult(x);x.cooldowns[M.id]=h.time+M.cooldown/we;let Y=x.facing,ne={...x.pos};if(te&&(M.aim==="target"||M.aim==="target_or_forward"||M.aim==="target_ground")&&(Y=yn(Yt(B.pos,x.pos)),ne={...B.pos},x.facing=Y),M.shape.type==="dash"){y(x,M,te?B:null);return}let ge=M.windup/we;x.cast={abilityId:M.id,ab:M,phase:"windup",start:h.time,impactAt:h.time+ge,endAt:h.time+ge+M.recovery/we,dir:Y,point:ne,targetId:te?B.id:null},M.shape.type!=="self"&&M.shape.type!=="single"&&(x.lastCombat=h.time);let de=M.shape.at==="aim"?ne:{...x.pos};u("cast_start",{id:x.id,ability:M.id,windup:mc(ge),interruptible:!!M.interruptible,telegraph:M.telegraph??null,shape:M.shape,center:de,dir:mc(Y),targetId:x.cast.targetId}),ge<=0&&g(x)}function y(x,M,B){let te;if(B){let we=gn(x.pos,B.pos),Y=B.radius+x.radius+.3,ne=Math.min(M.shape.distance,Math.max(0,we-Y));te=jn(x.pos,Cn(ls(Yt(B.pos,x.pos)),ne))}else te=jn(x.pos,Cn(pc(x.facing),M.shape.distance));te=j(te),x.dash={ab:M,from:{...x.pos},to:te,speed:M.shape.speed,targetId:B?.id??null},x.lastCombat=h.time,u("dash_start",{id:x.id,ability:M.id,from:{...x.pos},to:te})}function g(x){let M=x.cast,B=M.ab;M.phase="recovery";let te=m(x,B,M);u("impact",{id:x.id,ability:B.id,hits:te.map(we=>we.id),center:B.shape.at==="aim"?M.point:{...x.pos},dir:mc(M.dir)}),_(x,B,te),x.kind==="mob"&&(x.ai.lastAttackEnd=M.endAt)}function m(x,M,B){let te=M.shape,we=[...a.values()].filter(ne=>ne.alive&&ne.team!==x.team),Y=ne=>x.kind==="player"?ne.radius:0;switch(te.type){case"self":return[x];case"single":{let ne=B.targetId?a.get(B.targetId):null;return ne&&ne.alive&&gn(x.pos,ne.pos)<=M.range+ne.radius+.5?[ne]:[]}case"cone":return we.filter(ne=>Ep(x.pos,B.dir,te.radius,Ou(te.angle),ne.pos,Y(ne)));case"circle":{let ne=te.at==="aim"?B.point:x.pos;return we.filter(ge=>Sp(ne,te.radius,ge.pos,Y(ge)))}default:return[]}}function _(x,M,B){for(let te of M.effects){if(te.self){b(x,x,te,M);continue}for(let we of B)b(x,we,te,M)}}function b(x,M,B,te,we={}){switch(B.type){case"damage":if(B.onArrival&&!we.arrival)return;N(x,M,B.base,B.spread??0,te.id);break;case"status":if(B.ifNotInterrupted&&M._interruptedBy===te.id&&M._interruptedAt===h.time)return;v(M,B.status,B,x);break;case"interrupt":{if(M.cast&&M.cast.phase==="windup"&&M.cast.ab.interruptible){u("interrupted",{id:M.id,by:x.id,ability:M.cast.abilityId}),M.kind==="mob"&&(delete M.ai.used[M.cast.abilityId],M.ai.lastAttackEnd=h.time),M.cast=null,M._interruptedBy=te.id,M._interruptedAt=h.time;for(let ne of B.onSuccess??[])b(x,M,ne,te,{interrupted:!0})}else M.cast&&M.cast.phase==="windup"&&u("unstoppable",{id:M.id,by:x.id,ability:M.cast.abilityId});break}case"taunt":M.kind==="mob"&&M.alive&&(v(M,"taunted",{duration:B.duration},x),M.statuses.taunted.by=x.id,L(M,x,1),(M.ai.state==="idle"||M.ai.state==="alert")&&D(M));break;case"leap":{if(x.cast){let Y=x.cast.point,ne=gn(x.pos,Y);ne>.01&&(x.pos=j(jn(x.pos,Cn(ls(Yt(Y,x.pos)),Math.max(0,ne-(B.stopShort??.8))))))}break}case"absorb":{M.absorb=Math.round(M.maxHp*B.pctMaxHp),M.statuses.absorb={until:h.time+B.duration,start:h.time},u("absorb",{id:M.id,amount:M.absorb});break}}}function v(x,M,B,te){if(x.alive&&!(x.kind==="mob"&&x.ai.state==="evade")){if(ku.has(M)&&x.cast&&x.cast.phase==="windup"&&!x.cast.ab.interruptible&&x.kind==="mob"){u("unstoppable",{id:x.id,by:te?.id,ability:x.cast.abilityId});return}x.statuses[M]={...B,until:h.time+B.duration,start:h.time},ku.has(M)&&(x.cast&&(u("cast_cancel",{id:x.id,ability:x.cast.abilityId}),x.cast=null),x.queued=null),u("status",{id:x.id,status:M,duration:B.duration,by:te?.id??null})}}h.applyStatus=v;function N(x,M,B,te,we){if(!M.alive)return;if(C(M)){u("immune",{id:M.id,by:x.id,ability:we});return}let Y=B*(1+o.range(-te,te)),ne=!1;x.kind==="player"&&o.chance(i.critChance)&&(ne=!0,Y*=i.critMultiplier),h.has(x,"enraged")&&(Y*=x.statuses.enraged.damage),h.has(M,"exposed")&&(Y*=1.3);let ge=M.def.stats.armor??0;Y*=1-ge/(ge+i.armorConstant);let de=!1,Ie=!1;if(h.has(M,"block")){let z=M.statuses.block,le=yn(Yt(x.pos,M.pos));if(Math.abs(Fr(M.facing,le))<=Ou(z.arc)/2)if(h.time-z.start<=z.perfectWindow){if(Ie=!0,Y=0,u("perfect_block",{id:M.id,by:x.id,ability:we}),M.mana=Math.min(M.maxMana,M.mana+i.perfectBlockManaRefund),x.alive&&x!==M){let G=x.cast;x.cast=null,G&&x.kind==="mob"&&(x.ai.lastAttackEnd=h.time),v(x,"stun",{duration:1},M),v(x,"exposed",{duration:3},M)}}else de=!0,Y*=1-z.reduction}Y=Math.round(Y);let Ue=0;M.absorb>0&&h.has(M,"absorb")&&Y>0&&(Ue=Math.min(M.absorb,Y),M.absorb-=Ue,Y-=Ue),M.hp=Math.max(0,M.hp-Y),x.lastCombat=h.time,M.lastCombat=h.time,M.kind==="mob"&&(L(M,x,Y+Ue),M.ai.lastEngageAction=h.time,(M.ai.state==="idle"||M.ai.state==="alert")&&D(M)),x.kind==="mob"&&(x.ai.lastEngageAction=h.time),u("damage",{id:M.id,by:x.id,ability:we,amount:Y,crit:ne,blocked:de,perfect:Ie,absorbed:Ue,hp:M.hp}),M.hp<=0&&E(M,x)}h.applyDamage=N;function C(x){return!!(x.dash||x.kind==="mob"&&x.ai.state==="evade")}function L(x,M,B){if(M.kind!=="player")return;let te=M.def.role==="Tank"?1.5:1;x.threat.set(M.id,(x.threat.get(M.id)??0)+B*te)}h.addThreat=L;function D(x){x.ai.state="combat",x.ai.fightStart=h.time,x.ai.lastEngageAction=h.time,u("aggro",{id:x.id})}h.engage=D;function E(x,M){if(x.alive=!1,x.cast=null,x.dash=null,x.deadAt=h.time,x.statuses={},x.absorb=0,u("death",{id:x.id,by:M?.id??null}),x.kind==="mob"){x.ai.state="dead";let B=[];for(let te of x.def.loot??[])o.chance(te.chance)&&B.push({item:te.item,name:te.name,count:o.int(te.min,te.max)});u("loot",{id:x.id,to:M?.id??null,items:B})}else for(let B of a.values())B.kind==="mob"&&(B.threat.delete(x.id),B.targetId===x.id&&(B.targetId=null))}h.step=x=>{h.time+=x;for(let M of a.values()){if(!M.alive){K(M);continue}w(M),M.kind==="player"?H(M,x):Ap(h,M,x,W),U(M),F(M,x)}J()};function w(x){for(let[M,B]of Object.entries(x.statuses))B.until<=h.time&&(delete x.statuses[M],M==="absorb"&&(x.absorb=0),u("status_end",{id:x.id,status:M}))}function U(x){let M=x.cast;M&&(M.phase==="windup"&&h.time>=M.impactAt&&g(x),x.cast&&x.cast.phase==="recovery"&&h.time>=x.cast.endAt&&(x.cast=null,u("cast_end",{id:x.id,ability:M.abilityId})))}function F(x,M){let B=x.dash;if(!B)return;let te=Yt(B.to,x.pos),we=cs(te),Y=B.speed*M;if(we>1e-6&&(x.facing=yn(te)),we<=Y){x.pos={...B.to},x.dash=null,u("dash_end",{id:x.id,ability:B.ab.id});let ne=B.targetId?a.get(B.targetId):null,ge=ne&&ne.alive&&gn(x.pos,ne.pos)<=ne.radius+x.radius+1?[ne]:[];for(let de of B.ab.effects)for(let Ie of ge)b(x,Ie,de,B.ab,{arrival:!0});B.ab.recovery>0&&(x.cast={abilityId:B.ab.id,ab:B.ab,phase:"recovery",start:h.time,impactAt:h.time,endAt:h.time+B.ab.recovery,dir:x.facing,point:x.pos})}else x.pos=jn(x.pos,Cn(ls(te),Y))}function H(x,M){let B=x.def.stats,te=h.inCombat(x);if(x.mana=Math.min(x.maxMana,x.mana+(te?B.manaRegenInCombat:B.manaRegenOutOfCombat)*M),te||(x.hp=Math.min(x.maxHp,x.hp+x.maxHp*i.outOfCombatHpRegenPctPerSec*M)),x.queued){if(h.time>x.queued.until)x.queued=null;else if(!x.cast&&!x.dash){let Ie=x.queued;x.queued=null,h.useAbility(x.id,Ie.abilityId,{fromQueue:!0})}}let we=!x.dash&&!h.ccd(x)&&!h.has(x,"root")&&!(x.cast&&x.cast.phase==="windup"),Y=x.moveIntent,ne=Math.hypot(Y.x,Y.y)>.01;if(x.moving=!1,we&&ne){let Ie=B.moveSpeed*(h.has(x,"block")?.5:1);x.pos=j(jn(x.pos,Cn(Y,Ie*M))),x.moving=!0,x.cast||(x.facing=yn(Y))}let ge=x.targetId?a.get(x.targetId):null,de=h.autoAttackOf(x);if(x.swing.timer=Math.max(0,x.swing.timer-M),x.swing.pending&&h.time>=x.swing.pending.at){let Ie=x.swing.pending;x.swing.pending=null;let Ue=a.get(Ie.targetId),z=Ie.aa;Ue&&Ue.alive&&!h.ccd(x)&&gn(x.pos,Ue.pos)<=z.range+Ue.radius+.6?(N(x,Ue,z.damage,z.spread,z.id),x.mana=Math.min(x.maxMana,x.mana+(z.manaOnHit??0))):u("swing_miss",{id:x.id})}de&&ge&&ge.alive&&ge.team!==x.team&&!x.cast&&!x.dash&&!h.ccd(x)&&!h.has(x,"block")&&x.swing.timer<=0&&!x.swing.pending&&gn(x.pos,ge.pos)<=de.range+ge.radius&&(x.facing=yn(Yt(ge.pos,x.pos)),x.swing.timer=de.interval,x.swing.pending={at:h.time+de.windup,targetId:ge.id,aa:de},x.lastCombat=h.time,u("swing",{id:x.id,targetId:ge.id,windup:de.windup,attack:de.id})),!x.moving&&ge&&ge.alive&&!x.cast&&!x.dash&&h.inCombat(x)&&(x.facing=Br(x.facing,yn(Yt(ge.pos,x.pos)),12*M))}function K(x){if(x.kind==="player")h.time-x.deadAt>=i.playerRespawnDelay&&(x.alive=!0,x.hp=x.maxHp,x.mana=x.maxMana,x.pos={...i.graveyard},x.cooldowns={},x.swing={timer:0,pending:null},x.targetId=null,x.lastCombat=-99,u("respawn",{id:x.id,pos:{...x.pos}}));else{let M=x.def.ai;!x._corpseGone&&h.time-x.deadAt>=M.corpseTime&&(x._corpseGone=!0,u("corpse_gone",{id:x.id})),h.time-x.deadAt>=M.respawnDelay&&(Object.assign(x,{alive:!0,hp:x.maxHp,pos:{...x.spawn},cooldowns:{},statuses:{},targetId:null,_corpseGone:!1}),x.threat.clear(),x.ai={state:"idle",timer:1,wanderTo:null,fightStart:0,lastAttackEnd:-99,lastEngageAction:0,used:{}},u("respawn",{id:x.id,pos:{...x.pos}}))}}function J(){let x=[...a.values()].filter(M=>M.alive&&!M.dash);for(let M=0;M<x.length;M++)for(let B=M+1;B<x.length;B++){let te=x[M],we=x[B],Y=Yt(we.pos,te.pos),ne=cs(Y),ge=te.radius+we.radius;if(ne<ge&&ne>1e-6){let de=Cn(ls(Y),ge-ne),Ie=te.kind==="mob"?.1:.9,Ue=we.kind==="mob"?.1:.9,z=Ie+Ue;te.pos=j(Yt(te.pos,Cn(de,Ie/z))),we.pos=j(jn(we.pos,Cn(de,Ue/z)))}}}function j(x){if(r.length&&(x=ae(x)),!s)return x;if(s.minX!=null)return{x:Math.min(s.maxX,Math.max(s.minX,x.x)),y:Math.min(s.maxY,Math.max(s.minY,x.y))};let M=Math.hypot(x.x-s.x,x.y-s.y);if(M<=s.radius)return x;let B=s.radius/M;return{x:s.x+(x.x-s.x)*B,y:s.y+(x.y-s.y)*B}}function ae(x){let M={...x};for(let B=0;B<2;B++)for(let te of r)if(te.r!=null){let we=M.x-te.x,Y=M.y-te.y,ne=Math.hypot(we,Y),ge=te.r+.4;if(ne<ge){let de=ne>1e-6?ge/ne:0;M=ne>1e-6?{x:te.x+we*de,y:te.y+Y*de}:{x:te.x+ge,y:te.y}}}else{let we=te.minX-.4,Y=te.maxX+.4,ne=te.minY-.4,ge=te.maxY+.4;if(M.x>we&&M.x<Y&&M.y>ne&&M.y<ge){let de=[[M.x-we,{x:we,y:M.y}],[Y-M.x,{x:Y,y:M.y}],[M.y-ne,{x:M.x,y:ne}],[ge-M.y,{x:M.x,y:ge}]];de.sort((Ie,Ue)=>Ie[0]-Ue[0]),M=de[0][1]}}return M}h.blocked=x=>{let M=ae(x);return Math.hypot(M.x-x.x,M.y-x.y)>1e-6},h.clampToBounds=j;let W={startCast:p,emit:u,engage:D,clampToBounds:j};return h}function mc(i){return Math.round(i*1e3)/1e3}var ku,qM,Ip=Rt(()=>{Nu();Fu();Rp();ku=new Set(["stun","knockdown","daze"]),qM=.45});function Pp(i){let e={def:i,state:"available",progress:0};return e.accept=()=>e.state!=="available"?!1:(e.state="active",!0),e.onEvents=(t,n,s)=>{let r=[];if(e.state!=="active")return r;let o=i.objective;for(let a of n){if(a.type!=="death"||o.type!=="kill")continue;let c=t.get(a.id);if(!(!c||c.kind!=="mob"||c.defId!==o.mob)&&!(a.by!==s&&!c.threat?.has?.(s)&&!c._taggedBy?.has?.(s))&&(e.progress=Math.min(o.count,e.progress+1),r.push({type:"progress",progress:e.progress}),e.progress>=o.count)){e.state="ready",r.push({type:"ready"});break}}return r},e.turnIn=()=>e.state!=="ready"?!1:(e.state="done",!0),e}var Lp=Rt(()=>{});function Dp(i){let e=fc(1337),t=i.river,n=[{x:-13,y:17,w:7,d:5.5,rot:.08,roof:"thatch",h:3.2},{x:13,y:21,w:6.5,d:5,rot:-.1,roof:"slate",h:3.4},{x:-10,y:29,w:6,d:5,rot:.2,roof:"slate",h:3},{x:15,y:31,w:7.5,d:5.5,rot:-.05,roof:"thatch",h:3.6},{x:-22,y:23,w:5.5,d:4.5,rot:.35,roof:"thatch",h:2.9},{x:24,y:13,w:5,d:4.5,rot:-.3,roof:"slate",h:2.8}],s=[{type:"well",x:-4,y:17,r:1},{type:"stall",x:8,y:11.5,rot:-.4,r:1.4},{type:"cart",x:-7,y:9,rot:.6,r:1.2},{type:"hay",x:-17,y:10,r:1},{type:"hay",x:-15.5,y:8.4,r:.8},{type:"barrels",x:9,y:17,r:.7},{type:"crates",x:17,y:16,r:.8},{type:"barrels",x:-9,y:22,r:.7},{type:"campfire",x:2,y:19.5,r:.6},{type:"banner",x:6,y:13,r:.25},{type:"banner",x:-2.6,y:4.5,r:.2},{type:"banner",x:2.6,y:4.5,r:.2},{type:"signpost",x:3.2,y:6.5,r:.2},{type:"denrocks",x:-1,y:-32,r:2.4}],r=[{x1:-30,y1:6,x2:-19,y2:6},{x1:-30,y1:6,x2:-30,y2:14},{x1:19,y1:6,x2:32,y2:6},{x1:32,y1:6,x2:32,y2:2.5}],o=[],a=[],c=(u,d)=>{if(Math.abs(d-t.y)<t.halfWidth+2||Math.abs(u)<4.5&&d>-40)return!1;if(d>4&&Math.abs(u)<34&&d<36){for(let f of n)if(Math.hypot(u-f.x,d-f.y)<Math.max(f.w,f.d)*.8+2)return!1;for(let f of s)if(Math.hypot(u-f.x,d-f.y)<f.r+2.5)return!1;if(Math.hypot(u,d-16)<9)return!1}for(let f of i.mobs)if(Math.hypot(u-f.pos.x,d-f.pos.y)<(f.mob==="gnarlwood_brute"?9:4))return!1;for(let f of o)if(Math.hypot(u-f.x,d-f.y)<f.r*2+1.2)return!1;return!0};for(let u=0;u<260;u++){let d=e.int(0,3),f=i.bounds,p,y,g=e.range(-1,7);d===0?(p=e.range(f.minX-6,f.maxX+6),y=f.minY-g):d===1?(p=e.range(f.minX-6,f.maxX+6),y=f.maxY+g):d===2?(p=f.minX-g,y=e.range(f.minY-6,f.maxY+6)):(p=f.maxX+g,y=e.range(f.minY-6,f.maxY+6)),!(d===0&&Math.abs(p)<6)&&c(p,y)&&o.push({x:p,y,r:.7,s:e.range(.9,1.5),kind:e.chance(.45)?"pine":"oak",seed:e.int(0,999)})}for(let u=0;u<140&&o.length<330;u++){let d=e.range(-40,40),f=e.range(-42,32);c(d,f)&&!(f>4&&Math.abs(d)<26)&&o.push({x:d,y:f,r:.6,s:e.range(.8,1.3),kind:e.chance(.35)?"pine":"oak",seed:e.int(0,999)})}for(let u=0;u<70;u++){let d=e.range(-42,42),f=e.range(-44,32),p=e.range(.35,1.3);c(d,f)&&a.push({x:d,y:f,r:p,seed:e.int(0,999),solid:p>.8})}let l=[],h=80;l.push({minX:-h,maxX:-t.bridgeHalfWidth,minY:t.y-t.halfWidth,maxY:t.y+t.halfWidth}),l.push({minX:t.bridgeHalfWidth,maxX:h,minY:t.y-t.halfWidth,maxY:t.y+t.halfWidth});for(let u of n)l.push({minX:u.x-u.w/2,maxX:u.x+u.w/2,minY:u.y-u.d/2,maxY:u.y+u.d/2});for(let u of s)["banner","signpost","campfire"].includes(u.type)||l.push({x:u.x,y:u.y,r:u.r});for(let u of o)l.push({x:u.x,y:u.y,r:.45*u.s});for(let u of a)u.solid&&l.push({x:u.x,y:u.y,r:u.r*.8});return{houses:n,props:s,fences:r,trees:o,rocks:a,obstacles:l}}var Up=Rt(()=>{Nu()});var Op,Np=Rt(()=>{Op={_doc:"Global combat rules. Units: metres, seconds, degrees. Read by every engine; never hard-code these numbers in engine code.",armorConstant:500,critChance:.1,critMultiplier:1.5,outOfCombatDelay:5,outOfCombatHpRegenPctPerSec:.04,playerRespawnDelay:5,graveyard:{x:0,y:14},bodyRadius:{player:.45},perfectBlockManaRefund:15}});var hs,Fp=Rt(()=>{hs={_doc:"Sword and shield warrior (tank). All numbers are first-pass and tuned by tools/balance.mjs. 'requires' names the item a skill needs (sword or shield); without the sword the auto attack falls back to unarmedAttack.",id:"warrior_sword_shield",name:"Warrior",weapon:"Sword and shield",role:"Tank",stats:{maxHp:520,maxMana:100,armor:300,moveSpeed:4.5,manaRegenInCombat:2.5,manaRegenOutOfCombat:12,radius:.45},autoAttack:{id:"sword_swing",name:"Sword swing",interval:1.6,range:2.6,damage:24,spread:.12,manaOnHit:4,windup:.3,requires:"sword"},abilities:[{id:"cleaving_strike",slot:1,name:"Cleaving Strike",icon:"cleave",tooltip:"A wide sword arc that hits everything in front of you.",cost:{mana:12},cooldown:4,windup:.25,recovery:.2,range:3.2,aim:"target",shape:{type:"cone",radius:3.2,angle:120},effects:[{type:"damage",base:46,spread:.1}],requires:"sword"},{id:"shield_bash",slot:2,name:"Shield Bash",icon:"bash",tooltip:"Slam your shield into the enemy. Interrupts a spell being cast and leaves the enemy stunned and exposed.",cost:{mana:15},cooldown:10,windup:.12,recovery:.2,range:3,aim:"target",requiresTarget:!0,shape:{type:"single"},effects:[{type:"damage",base:16,spread:.1},{type:"interrupt",onSuccess:[{type:"status",status:"stun",duration:1.5},{type:"status",status:"exposed",duration:4}]},{type:"status",status:"daze",duration:.5,ifNotInterrupted:!0}],requires:"shield"},{id:"bulwark",slot:3,name:"Bulwark",icon:"bulwark",tooltip:"Raise your shield for 1.5 seconds. Blocks 60% of damage from the front. Block in the first moment of a hit for a Perfect Block: no damage, the enemy staggers and you regain mana.",cost:{mana:6},cooldown:7,windup:0,recovery:0,range:0,aim:"none",shape:{type:"self"},effects:[{type:"status",status:"block",duration:1.5,reduction:.6,arc:180,perfectWindow:.4}],requires:"shield"},{id:"vanguard_charge",slot:4,name:"Vanguard Charge",icon:"charge",tooltip:"Rush up to 9 metres to your target, or forward. You cannot be hit while charging. Use it to close in or to escape a danger zone.",cost:{mana:18},cooldown:12,windup:0,recovery:.1,range:9,aim:"target_or_forward",shape:{type:"dash",distance:9,speed:28},effects:[{type:"damage",base:22,spread:.1,onArrival:!0}],requires:"sword"},{id:"challenging_roar",slot:5,name:"Challenging Roar",icon:"roar",tooltip:"A battle cry. Forces nearby enemies to attack you for 4 seconds and wraps you in a shield that absorbs damage equal to 18% of your health.",cost:{mana:25},cooldown:25,windup:.2,recovery:.2,range:8,aim:"none",shape:{type:"circle",radius:8,at:"self"},effects:[{type:"taunt",duration:4},{type:"absorb",pctMaxHp:.18,duration:8,self:!0}],requires:"shield"}],unarmedAttack:{id:"fist",name:"Punch",interval:1.4,range:1.9,damage:7,spread:.15,manaOnHit:2,windup:.25}}});var Qn,Bp=Rt(()=>{Qn={_doc:"Tutorial mob. Our own design: a lean grey-brown forest wolf with a ridge of moss and bramble thorns along its spine and amber eyes. Hunts in pairs. Two readable attacks: a quick Bite and a telegraphed Lunge you can sidestep (or Shield Bash once you have the shield).",id:"mossback_wolf",name:"Mossback Wolf",rank:"Normal",level:1,stats:{maxHp:210,armor:40,moveSpeed:4.9,radius:.6},ai:{aggroRadius:7,noticeDelay:.6,wanderRadius:3.5,wanderPause:[1.5,4],wanderSpeedFactor:.3,leashRadius:22,outOfReachEvadeTime:7,evadeSpeedFactor:1.6,meleeRange:1.9,minGapBetweenAttacks:.7,respawnDelay:25,corpseTime:6},abilities:[{id:"wolf_bite",name:"Bite",tooltip:"A quick snap at whoever is in front of it.",cooldown:2,windup:.45,recovery:.45,range:2,aim:"target",interruptible:!1,telegraph:"cone",shape:{type:"cone",radius:2.1,angle:80},effects:[{type:"damage",base:17,spread:.15}],use:{maxDistance:1.8},priority:1},{id:"wolf_lunge",name:"Lunge",tooltip:"Crouches, then leaps at the spot you were standing on. Step aside, or Shield Bash it while it crouches.",cooldown:8,windup:.95,recovery:.6,range:7,aim:"target_ground",interruptible:!0,telegraph:"circle",shape:{type:"circle",radius:1.5,at:"aim"},effects:[{type:"damage",base:32,spread:.1},{type:"leap",self:!0,stopShort:.9}],use:{minDistance:3,maxDistance:7,minFightTime:1},priority:2}],loot:[{item:"mossy_pelt",name:"Mossy Wolf Pelt",chance:.8,min:1,max:1},{item:"wolf_fang",name:"Wolf Fang",chance:.3,min:1,max:2}]}});var xn,kp=Rt(()=>{xn={_doc:"First test mob. Every attack has a readable warning (telegraph) whose length is set here.",id:"gnarlwood_brute",name:"Gnarlwood Brute",rank:"Elite",level:1,stats:{maxHp:850,armor:150,moveSpeed:3.6,radius:.9},ai:{aggroRadius:9,noticeDelay:.5,wanderRadius:4,wanderPause:[2,4.5],wanderSpeedFactor:.35,leashRadius:30,outOfReachEvadeTime:10,evadeSpeedFactor:1.8,meleeRange:2.9,minGapBetweenAttacks:.5,respawnDelay:20,corpseTime:8},abilities:[{id:"bark_swipe",name:"Bark Swipe",tooltip:"A sweeping backhand with the root fist. Short warning, small cone in front.",cooldown:2.6,windup:.75,recovery:.55,range:3.3,aim:"target",interruptible:!1,telegraph:"cone",shape:{type:"cone",radius:3.3,angle:100},effects:[{type:"damage",base:40,spread:.1}],use:{maxDistance:3},priority:1},{id:"root_slam",name:"Root Slam",tooltip:"Raises the giant fist and slams the ground around itself. Long warning. Cannot be interrupted: get out or block.",cooldown:9,windup:1.4,recovery:1,range:0,aim:"self",interruptible:!1,telegraph:"circle",shape:{type:"circle",radius:3.6,at:"self"},effects:[{type:"damage",base:110,spread:.05},{type:"status",status:"knockdown",duration:.8}],use:{maxDistance:3,minFightTime:4},priority:2},{id:"grasping_roots",name:"Grasping Roots",tooltip:"Calls roots up under a far-away target. Interruptible: Shield Bash it, or step out of the circle.",cooldown:11,windup:1.3,recovery:.6,range:13,aim:"target_ground",interruptible:!0,telegraph:"circle",shape:{type:"circle",radius:2.2,at:"aim"},effects:[{type:"damage",base:30,spread:.1},{type:"status",status:"root",duration:2}],use:{minDistance:4.5,maxDistance:13},priority:3},{id:"sap_frenzy",name:"Sap Frenzy",tooltip:"Below 35% health it roars and its cracks burn red: attacks come 20% faster and hit 20% harder. Interrupt the roar to delay it.",cooldown:8,windup:1.2,recovery:.3,range:0,aim:"none",interruptible:!0,telegraph:"self",shape:{type:"self"},effects:[{type:"status",status:"enraged",duration:9999,speed:1.2,damage:1.2}],use:{belowHpPct:.35,once:!0},priority:4}],loot:[{item:"gnarled_heartwood",name:"Gnarled Heartwood",chance:1,min:1,max:2},{item:"ember_sap",name:"Ember Sap",chance:.35,min:1,max:1}]}});var vt,Hp=Rt(()=>{vt={_doc:"Starting area: Brightwater Hamlet. Map units are metres, x = east, y = south. Engines read the layout, spawns and quest from here; nothing about the quest is hard-coded in engine code.",id:"brightwater_hamlet",name:"Brightwater Hamlet",bounds:{minX:-44,maxX:44,minY:-46,maxY:34},playerStart:{x:0,y:24},graveyard:{x:0,y:20},startGear:[],river:{y:0,halfWidth:2.6,bridgeHalfWidth:2},npcs:[{id:"warden_brannoc",name:"Warden Brannoc",title:"Hamlet Warden",pos:{x:4,y:14},facing:-2.4,talkRange:3.6}],mobs:[{mob:"mossback_wolf",pos:{x:-10,y:-12}},{mob:"mossback_wolf",pos:{x:-7,y:-14}},{mob:"mossback_wolf",pos:{x:9,y:-17}},{mob:"mossback_wolf",pos:{x:12,y:-15}},{mob:"mossback_wolf",pos:{x:-3,y:-27}},{mob:"mossback_wolf",pos:{x:1,y:-29}},{mob:"gnarlwood_brute",pos:{x:26,y:-34},optional:!0}],items:{sword:{name:"Warden's Longsword",kind:"weapon",text:"A plain, well-kept blade from the hamlet armoury. Unlocks Cleaving Strike and Vanguard Charge."},shield:{name:"Brightwater Heater Shield",kind:"offhand",text:"Teal and gold, the hamlet's colours. Unlocks Shield Bash, Bulwark and Challenging Roar."}},quest:{id:"wolves_at_the_ford",name:"Wolves at the Ford",giver:"warden_brannoc",offer:["You there! Good timing. Mossback wolves have come down from the hills and crossed our ford. They've already taken two sheep.","I can't leave the hamlet. Take this sword, cross the bridge to the north and thin the pack. Five wolves should send the rest running."],accept:"Take the sword",giveOnAccept:"sword",objective:{type:"kill",mob:"mossback_wolf",count:5,text:"Mossback Wolves slain"},progressHint:"The wolves roam the meadow north of the river. Cross the bridge.",turnIn:["Five of them? Ha! The ford is safe again, and the sheep thank you.","A sword alone won't keep you alive out there. Take this shield. Raise it just before a blow lands, and slam it into anything that tries something clever."],complete:"Take the shield",reward:"shield",after:"The road beyond the hamlet is yours now. If you want a real fight, an old Gnarlwood Brute sleeps in the clearing to the north-east. Bring your shield."}}});function ei(i){let e=i;return()=>(e=e*16807%2147483647,(e-1)/2147483646)}function zp(i=512){let e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=ei(7);t.fillStyle="#68863f",t.fillRect(0,0,i,i);for(let s=0;s<40;s++){let r=n()*i,o=n()*i,a=30+n()*90,c=["#729346","#5c7a37","#7d9a4a","#617f3a","#86a052"][Math.floor(n()*5)];for(let[l,h]of[[0,0],[i,0],[-i,0],[0,i],[0,-i]]){let u=t.createRadialGradient(r+l,o+h,0,r+l,o+h,a);u.addColorStop(0,c),u.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=u,t.beginPath(),t.arc(r+l,o+h,a,0,Math.PI*2),t.fill()}}for(let s=0;s<5e3;s++){let r=n()*i,o=n()*i,a=3+n()*7;t.strokeStyle=n()<.55?`rgba(${170+n()*30},${200+n()*30},${100+n()*30},0.30)`:"rgba(38,60,26,0.28)",t.lineWidth=1+n()*1.5,t.beginPath(),t.moveTo(r,o),t.lineTo(r+(n()-.5)*4,o-a),t.stroke()}for(let s=0;s<26;s++)t.fillStyle=["#f3e7a1","#e9b7d0","#ffffff"][s%3],t.beginPath(),t.arc(n()*i,n()*i,1.6,0,Math.PI*2),t.fill();return e}function en(i,e,t,n,s,r=.1,o=Math.random){let a=i.attributes.position,c=new Float32Array(a.count*3),l=new Re(e),h=new Re(t),u=new Re;for(let d=0;d<a.count;d++){let f=Bt.clamp((a.getY(d)-n)/(s-n),0,1);u.copy(h).lerp(l,f);let p=1+(o()-.5)*r;c.set([u.r*p,u.g*p,u.b*p],d*3)}return i.setAttribute("color",new yt(c,3)),i}function Gp(i,{shape:e,center:t,dir:n,windup:s,color:r="#ff6a1a"}){let o=new nt;o.position.set(t.x,.03,t.y);let a;if(e.type==="cone"){let d=e.angle*Math.PI/180;a=new ri(e.radius,40,-d/2,d),o.rotation.y=-n}else a=new ri(e.radius,64);let c=new mn({vertexShader:jM,fragmentShader:QM,transparent:!0,depthWrite:!1,uniforms:{progress:{value:0},color:{value:new Re(r)},alpha:{value:1},edgeW:{value:e.type==="cone"?.05:.06}}}),l=new $e(a,c);if(l.rotation.x=-Math.PI/2,l.renderOrder=2,o.add(l),e.type==="cone"){let d=e.angle*Math.PI/180;for(let f of[-1,1]){let p=new $e(new qt(e.radius,.07),new Et({color:r,transparent:!0,opacity:.9,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.rotation.z=f*d/2,p.position.set(Math.cos(f*d/2)*e.radius/2,.005,-Math.sin(f*d/2)*e.radius/2),o.add(p)}}i.add(o);let h=performance.now(),u=-1;return{update(d){c.uniforms.progress.value=Math.min(1,d)},impact(){u=performance.now(),c.uniforms.progress.value=1},tick(){if(u<0)return!0;let d=(performance.now()-u)/260;return c.uniforms.alpha.value=Math.max(0,1-d),o.children.forEach(f=>{f!==l&&(f.material.opacity=Math.max(0,.9-d))}),d>=1?(i.remove(o),a.dispose(),c.dispose(),!1):!0},remove(){u=performance.now()-150}}}function kr(i,e,{radius:t=3,color:n="#e8c48a",life:s=.45}={}){let r=new Pr(.6,1,48),o=new Et({color:n,transparent:!0,opacity:.85,depthWrite:!1,side:bt}),a=new $e(r,o);a.rotation.x=-Math.PI/2,a.position.set(e.x,.06,e.y),i.add(a);let c=performance.now();return{tick(){let l=(performance.now()-c)/1e3/s;return a.scale.setScalar(.3+l*t),o.opacity=.85*(1-l),l>=1?(i.remove(a),r.dispose(),o.dispose(),!1):!0}}}function Vp(i,e,t){let n=new nt;n.position.set(e.x,0,e.y),i.add(n);let s=new ht({color:"#5a3d24",flatShading:!0});for(let o=0;o<9;o++){let a=o/9*Math.PI*2,c=t*(.3+Math.random()*.6),l=new $e(new Pt(.16,1.5,5),s);l.position.set(Math.cos(a)*c,-.8,Math.sin(a)*c),l.rotation.set((Math.random()-.5)*.6,0,(Math.random()-.5)*.6),l.castShadow=!0,n.add(l)}let r=performance.now();return{tick(){let o=(performance.now()-r)/1e3,a=Math.min(1,o/.15),c=Math.max(0,(o-1.6)/.4);return n.position.y=(a-c)*.8-.1,o>2?(i.remove(n),!1):!0}}}var jM,QM,Hu=Rt(()=>{ci();jM="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",QM=`
uniform float progress; uniform vec3 color; uniform float alpha; uniform float edgeW;
varying vec2 vUv;
void main(){
  float r = length(vUv - 0.5) * 2.0;
  if (r > 1.0) discard;
  float edge = smoothstep(1.0 - edgeW, 1.0 - edgeW*0.4, r);
  float fill = step(r, progress) * 0.42;
  float front = smoothstep(progress - 0.06, progress, r) * step(r, progress) * 0.5;
  float base = 0.13;
  float a = max(max(edge * 0.95, fill + front), base) * alpha;
  vec3 col = mix(color, vec3(1.0, 0.95, 0.8), edge * 0.25 + front * 0.6);
  gl_FragColor = vec4(col, a);
}`});function eb(i,e,t){return Math.sin(i*3.1+e*1.7)*.5+Math.sin(e*4.3+t*2.9)*.3+Math.sin(t*5.7+i*2.3)*.2}function tb(i=512,e=512){let t=document.createElement("canvas");t.width=i,t.height=e;let n=t.getContext("2d"),s=n.createLinearGradient(0,0,0,e);s.addColorStop(0,"#a37a52"),s.addColorStop(.5,"#6e4c30"),s.addColorStop(1,"#3e2a19"),n.fillStyle=s,n.fillRect(0,0,i,e);for(let r=0;r<260;r++){let o=Math.random()*i,a=Math.random()*e,c=30+Math.random()*120;n.strokeStyle=Math.random()<.5?"rgba(40,24,12,0.55)":"rgba(160,120,80,0.35)",n.lineWidth=2+Math.random()*6,n.beginPath(),n.moveTo(o,a),n.bezierCurveTo(o+8,a+c*.3,o-8,a+c*.6,o+3,a+c),n.stroke()}return t}function nb(i=512,e=512){let t=document.createElement("canvas");t.width=i,t.height=e;let n=t.getContext("2d");n.fillStyle="#000",n.fillRect(0,0,i,e),n.lineCap="round";for(let s=0;s<26;s++){let r=Math.random()*i,o=e*(.15+Math.random()*.7);n.strokeStyle="#ff9a2e",n.shadowColor="#ffcf6a",n.shadowBlur=10,n.lineWidth=5+Math.random()*6,n.beginPath(),n.moveTo(r,o);for(let a=0;a<6;a++)r+=(Math.random()-.5)*40,o+=12+Math.random()*22,n.lineTo(r,o);n.stroke()}return t}function Wp(i,e,t,n,s,r=.06){let o=i.attributes.position,a=new Float32Array(o.count*3),c=new Re(e),l=new Re(t),h=new Re;for(let u=0;u<o.count;u++){let d=Bt.clamp((o.getY(u)-n)/(s-n),0,1);h.copy(l).lerp(c,d);let f=1+(Math.random()-.5)*r;a.set([h.r*f,h.g*f,h.b*f],u*3)}return i.setAttribute("color",new yt(a,3)),i}function us(i,e,t=1){let n=i.attributes.position,s=new P;for(let r=0;r<n.count;r++){s.fromBufferAttribute(n,r);let o=eb(s.x*t,s.y*t,s.z*t);s.multiplyScalar(1+o*e),n.setXYZ(r,s.x,s.y,s.z)}return i.computeVertexNormals(),i}function zu(){let i=new nt,e=new nt;i.add(e);let t=new an(tb());t.colorSpace=ct;let n=new an(nb());n.colorSpace=ct;let s=new Re("#ff8a1e"),r=new Je({map:t,emissiveMap:n,emissive:s.clone(),emissiveIntensity:.75,roughness:.95,flatShading:!0}),o=new Je({map:t,roughness:.95,flatShading:!0,emissive:new Re("#000")}),a=new Je({vertexColors:!0,roughness:1,flatShading:!0}),c=new Je({vertexColors:!0,roughness:.9,flatShading:!0}),l=new Et({color:"#ffcf5a"}),h=[r,o,a,c],u=(F,H,K,J=[0,0,0],j=[0,0,0],ae=[1,1,1])=>{let W=new $e(F,H);return W.position.set(...J),W.rotation.set(...j),W.scale.set(...ae),W.castShadow=!0,W.receiveShadow=!0,K.add(W),W},d=new nt;d.position.set(0,1.25,0),e.add(d);let f=u(us(new We(1,20,16),.12,1.3),r,d,[0,.55,0],[.35,0,0],[1.05,1.25,.9]),p=Wp(us(new We(1.02,18,10,0,Math.PI*2,0,Math.PI*.3),.2,2.2),"#9bb84a","#46702a",.5,1,.2);u(p,a,d,[0,.5,-.35],[-.35,0,0],[.95,1.1,.9]);for(let[F,H,K,J]of[[-.35,1.55,-.45,.28],[.3,1.45,-.6,.22],[.05,1.75,-.2,.18]])u(Wp(us(new Zn(1,0),.1),"#b9b3a2","#5c5a54",-1,1),c,d,[F,H,K],[F,H,K],[J,J*.8,J]);let y=new Je({color:"#d9c7a0",roughness:.8,flatShading:!0});for(let[F,H,K,J]of[[.5,1.35,-.35,.16],[.62,1.2,-.2,.11],[-.55,1.25,-.3,.13]])u(new at(.03*J*10,.04*J*10,J*1.2,6),y,d,[F,H-J*.4,K]),u(new We(J,8,5,0,Math.PI*2,0,Math.PI/2),y,d,[F,H,K]);let g=new nt;g.position.set(0,.95,.75),d.add(g),u(us(new Zn(.42,1),.12,2),r,g,[0,0,0],[0,0,0],[1.1,.85,1]),u(new je(.85,.16,.3),o,g,[0,.2,.22],[.3,0,0]);let m=[];for(let F of[-.16,.16])m.push(u(new We(.065,8,6),l,g,[F,.06,.38]));for(let F=0;F<5;F++)u(new Pt(.05,.18,4),o,g,[-.2+F*.1,-.22,.32],[Math.PI,0,0]);let _=new nt;_.position.set(-.95,1.05,.15),d.add(_),u(us(new at(.38,.3,1.1,9,3),.1,2),r,_,[0,-.5,0]);let b=new nt;b.position.set(0,-1.05,0),_.add(b),u(us(new at(.42,.5,1,9,3),.12,2),r,b,[0,-.45,0]);let v=u(us(new ai(.8,1),.16,1.8),r,b,[0,-1.2,.05]);for(let F=0;F<7;F++){let H=F/7*Math.PI*2;u(new Pt(.12,.5,5),o,b,[Math.cos(H)*.62,-1.2+Math.sin(H*2)*.2,Math.sin(H)*.62],[Math.sin(H)*1.2,0,-Math.cos(H)*1.2])}u(p.clone(),a,_,[0,.05,0],[0,0,.3],[.45,.4,.45]);let N=new nt;N.position.set(.85,1,.25),d.add(N),u(new at(.2,.16,.8,7),o,N,[0,-.38,0]);let C=new nt;C.position.set(0,-.75,0),N.add(C),u(new at(.16,.13,.7,7),o,C,[0,-.3,0]);for(let F=0;F<3;F++)u(new Pt(.06,.38,4),o,C,[-.1+F*.1,-.78,.06],[Math.PI,0,(F-1)*.25]);let L=[];for(let F of[-.45,.45]){let H=new nt;H.position.set(F,1.15,0),e.add(H),u(us(new at(.3,.42,1.15,8,2),.08,2),o,H,[0,-.6,0]);for(let K=0;K<4;K++){let J=-.9+K*.6;u(new Pt(.11,.6,5),o,H,[Math.sin(J)*.38,-1.08,Math.cos(J)*.38],[Math.cos(J)*1.25,0,-Math.sin(J)*1.25])}L.push(H)}let D=new Kn("#ff8a1e",0,6,2);D.position.set(0,1.8,.8),e.add(D),i.scale.setScalar(1.15);let E={walk:0,flash:0,glow:.8,enraged:!1,deadT:-1,stun:0,hitShake:0,eyes:m},w={body:d.rotation.clone(),armR:_.rotation.clone(),foreR:b.rotation.clone(),armL:N.rotation.clone(),head:g.rotation.clone()};function U(F,H){let K=W=>W*W*(3-2*W);d.rotation.copy(w.body),_.rotation.copy(w.armR),b.rotation.copy(w.foreR),N.rotation.copy(w.armL),g.rotation.copy(w.head),e.position.set(0,0,0),e.rotation.set(0,0,0),d.position.y=1.25;let J=H.enraged?1.6:.75;if(H.moving){E.walk+=F*(H.fast?9:5);let W=E.walk;L[0].rotation.x=Math.sin(W)*.45,L[1].rotation.x=-Math.sin(W)*.45,e.position.y=Math.abs(Math.sin(W))*.08,d.rotation.z=Math.sin(W)*.06,_.rotation.x=-Math.sin(W)*.25,N.rotation.x=Math.sin(W)*.35}else{L[0].rotation.x=L[1].rotation.x=0;let W=Math.sin(performance.now()/600)*.03;d.position.y=1.25+W,_.rotation.z=W}let j=H.cast;if(j){let W=K(Math.min(1,j.progress));if(j.abilityId==="root_slam")if(j.phase==="windup")_.rotation.x=-2.6*W,_.rotation.z=-.3*W,b.rotation.x=-.6*W,d.rotation.x=.35-.5*W,e.position.y=.15*W,N.rotation.x=-1.2*W,J=1+3*W;else{let x=Math.min(1,j.recoveryT/.12);_.rotation.x=-2.6+3.4*x,d.rotation.x=-.15+.75*x,b.rotation.x=-.6+.6*x,J=2.5*(1-x)+.8}else if(j.abilityId==="bark_swipe")if(j.phase==="windup")_.rotation.y=1.1*W,_.rotation.z=-1.1*W,d.rotation.y=.6*W,J=.8+1.6*W;else{let x=Math.min(1,j.recoveryT/.1);_.rotation.z=-1.1+.4*x,_.rotation.y=1.1-2.4*x,d.rotation.y=.6-1.1*x}else j.abilityId==="grasping_roots"?j.phase==="windup"&&(_.rotation.x=.5*W,N.rotation.x=.6*W,d.rotation.x=.35+.35*W,e.position.y=-.15*W,J=.8+2*W):j.abilityId==="sap_frenzy"&&j.phase==="windup"&&(_.rotation.z=-1*W,N.rotation.z=1.2*W,d.rotation.x=.35-.7*W,g.rotation.x=-.6*W,J=1+3*W,e.position.x=Math.sin(performance.now()/25)*.03*W)}if(H.stunned&&(e.rotation.z=Math.sin(performance.now()/90)*.08,d.rotation.x=.6,J=.3),E.hitShake>0&&(E.hitShake-=F,e.position.x+=Math.sin(performance.now()/15)*.05),H.dead){E.deadT<0&&(E.deadT=0),E.deadT+=F;let W=Math.min(1,E.deadT/.9);e.rotation.x=-K(W)*1.45,e.position.y=-K(W)*.6-Math.max(0,E.deadT-6)*.4,J=0}else E.deadT=-1;E.glow+=(J-E.glow)*Math.min(1,F*10);let ae=H.enraged?new Re("#ff3a1e"):new Re("#ff8a1e");r.emissive.copy(ae),r.emissiveIntensity=E.glow,D.color.copy(ae),D.intensity=Math.max(0,E.glow-.8)*6,l.color.set(H.enraged?"#ff5533":"#ffcf5a"),E.flash>0?(E.flash-=F,r.emissive.set("#ffffff"),r.emissiveIntensity=.9,o.emissive.set("#ffffff"),o.emissiveIntensity=.5):(o.emissive.set("#000"),o.emissiveIntensity=0)}return{root:i,update:U,flash:()=>{E.flash=.08,E.hitShake=.12},height:3.2}}var Xp=Rt(()=>{ci()});var Hr,zr,qp,Yp=Rt(()=>{Hr=(i,e,t)=>`<defs><radialGradient id="${i}" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="${e}"/><stop offset="1" stop-color="${t}"/></radialGradient></defs>`,zr=i=>`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${i}</svg>`,qp={cleave:zr(`${Hr("gc","#5a3a2a","#1c120d")}<rect width="64" height="64" fill="url(#gc)"/>
    <path d="M10 50 C 18 20, 44 10, 56 14" stroke="#ffd27a" stroke-width="5" fill="none" stroke-linecap="round" opacity=".55"/>
    <path d="M14 46 C 22 24, 42 16, 52 18" stroke="#fff3d0" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <g transform="rotate(-40 32 34)"><rect x="29" y="8" width="7" height="34" rx="2" fill="#cfd8e6"/><rect x="31.5" y="8" width="2" height="34" fill="#8fa3bd"/><path d="M29 8 L32.5 2 L36 8Z" fill="#e6edf6"/>
    <rect x="22" y="41" width="21" height="5" rx="2" fill="#d9a632"/><rect x="30" y="46" width="5" height="10" fill="#6b3f22"/><circle cx="32.5" cy="58" r="3" fill="#d9a632"/></g>`),bash:zr(`${Hr("gb","#3c4f63","#141c25")}<rect width="64" height="64" fill="url(#gb)"/>
    <g stroke="#ffcf6a" stroke-width="3" stroke-linecap="round"><path d="M50 14 L58 8"/><path d="M54 26 L62 24"/><path d="M44 8 L46 1"/></g>
    <circle cx="28" cy="36" r="20" fill="#2f7f86" stroke="#d9a632" stroke-width="4"/><circle cx="28" cy="36" r="7" fill="#d9a632"/><circle cx="26" cy="34" r="2.5" fill="#fff3c4"/>
    <path d="M28 18 L28 54 M10 36 L46 36" stroke="#1f5b61" stroke-width="2"/>`),bulwark:zr(`${Hr("gw","#3a5a6a","#0f1a22")}<rect width="64" height="64" fill="url(#gw)"/>
    <path d="M32 6 L54 14 L52 34 C 50 46, 42 54, 32 59 C 22 54, 14 46, 12 34 L10 14Z" fill="#2f7f86" stroke="#d9a632" stroke-width="3.5"/>
    <path d="M32 12 L48 18 L46 33 C 44 42, 39 48, 32 52Z" fill="#43a2a8" opacity=".6"/>
    <path d="M24 30 L32 22 L40 30 L32 44Z" fill="#7ff0ff" opacity=".9"/><circle cx="32" cy="32" r="22" fill="none" stroke="#9ff6ff" stroke-width="1.5" opacity=".5"/>`),charge:zr(`${Hr("gh","#6a3a1a","#1d0f08")}<rect width="64" height="64" fill="url(#gh)"/>
    <g stroke="#ffd27a" stroke-width="3" stroke-linecap="round" opacity=".8"><path d="M6 22 H24"/><path d="M4 32 H20"/><path d="M8 42 H24"/></g>
    <path d="M22 20 L44 20 L44 12 L60 32 L44 52 L44 44 L22 44Z" fill="#f2b84b" stroke="#fff0c4" stroke-width="2"/>`),roar:zr(`${Hr("gr","#6a1e1e","#1c0707")}<rect width="64" height="64" fill="url(#gr)"/>
    <g fill="none" stroke="#ffcf6a" stroke-width="3" stroke-linecap="round"><path d="M40 20 A16 16 0 0 1 40 44"/><path d="M47 13 A26 26 0 0 1 47 51" opacity=".75"/><path d="M54 7 A35 35 0 0 1 54 57" opacity=".45"/></g>
    <path d="M10 22 C 14 12, 30 12, 34 22 L34 42 C 30 52, 14 52, 10 42Z" fill="#c9cfd6" stroke="#d9a632" stroke-width="3"/>
    <path d="M14 30 H30 M14 30 L18 40 L22 32 L26 40 L30 30" stroke="#1c0707" stroke-width="3" fill="#3a0c0c"/>`),sword:zr(`${Hr("gs","#4a4a4a","#151515")}<rect width="64" height="64" fill="url(#gs)"/><g transform="rotate(45 32 32)"><rect x="29" y="6" width="6" height="36" fill="#cfd8e6"/><rect x="22" y="41" width="20" height="5" fill="#d9a632"/><rect x="30" y="46" width="4" height="10" fill="#6b3f22"/></g>`)}});function $p(){let i=null,e=null,t=null,n=()=>{if(i)return!0;try{i=new(window.AudioContext||window.webkitAudioContext),e=i.createGain(),e.gain.value=.55,e.connect(i.destination),t=i.createBuffer(1,i.sampleRate,i.sampleRate);let a=t.getChannelData(0);for(let c=0;c<a.length;c++)a[c]=Math.random()*2-1;return!0}catch{return!1}},s=()=>i&&i.state==="running";function r(a,{type:c="bandpass",f0:l=1e3,f1:h=l,q:u=1,gain:d=.5,attack:f=.005}={}){let p=i.currentTime,y=i.createBufferSource();y.buffer=t;let g=i.createBiquadFilter();g.type=c,g.Q.value=u,g.frequency.setValueAtTime(l,p),g.frequency.exponentialRampToValueAtTime(Math.max(20,h),p+a);let m=i.createGain();m.gain.setValueAtTime(1e-4,p),m.gain.exponentialRampToValueAtTime(d,p+f),m.gain.exponentialRampToValueAtTime(1e-4,p+a),y.connect(g),g.connect(m),m.connect(e),y.start(p),y.stop(p+a+.05)}function o(a,{type:c="sine",f0:l=200,f1:h=l,gain:u=.4,attack:d=.004}={}){let f=i.currentTime,p=i.createOscillator();p.type=c,p.frequency.setValueAtTime(l,f),p.frequency.exponentialRampToValueAtTime(Math.max(20,h),f+a);let y=i.createGain();y.gain.setValueAtTime(1e-4,f),y.gain.exponentialRampToValueAtTime(u,f+d),y.gain.exponentialRampToValueAtTime(1e-4,f+a),p.connect(y),y.connect(e),p.start(f),p.stop(f+a+.05)}return{resume(){n()&&i.state!=="running"&&i.resume().catch(()=>{})},hit(a=1){s()&&(r(.12,{f0:1800*a,f1:400,q:.8,gain:.5*a}),o(.14,{f0:140*a,f1:60,gain:.5*a}))},hurt(){s()&&(r(.16,{f0:700,f1:200,q:1,gain:.45}),o(.18,{type:"triangle",f0:110,f1:55,gain:.35}))},clang(a=1){if(s()){for(let c of[620,1240,1870,2730])o(.35*a,{type:"sine",f0:c*(.97+Math.random()*.06),f1:c*.98,gain:.12*a});r(.05,{type:"highpass",f0:3e3,gain:.3*a})}},whoosh(a=.7){s()&&r(.22,{f0:400,f1:2200,q:2,gain:.25*a,attack:.06})},boom(a=1){s()&&(o(.7,{f0:90,f1:32,gain:.8*a}),r(.6,{type:"lowpass",f0:900,f1:120,gain:.6*a}))},crack(){s()&&(r(.3,{f0:300,f1:900,q:3,gain:.45}),o(.25,{type:"square",f0:70,f1:50,gain:.12}))},roar(a=1){s()&&(o(.9*a+.2,{type:"sawtooth",f0:85,f1:60,gain:.18*a,attack:.08}),r(.9*a+.2,{f0:300,f1:180,q:1.5,gain:.35*a,attack:.1}))},warn(a=.5){s()&&o(.5,{type:"triangle",f0:70,f1:95,gain:.25*a,attack:.05})},error(){s()&&o(.08,{type:"square",f0:220,f1:200,gain:.08})}}}var Zp=Rt(()=>{});async function Gu(i,e="warrior.txt",t=4346776){let n=await fetch(e);if(!n.ok)throw new Error(`model ${n.status}`);let s=+n.headers.get("Content-Length")||t,r=n.body.getReader(),o=[],a=0;for(;;){let{done:u,value:d}=await r.read();if(u)break;o.push(d),a+=d.length,i(Math.min(1,a/s))}let c=new TextDecoder().decode(await new Blob(o).arrayBuffer()),l=atob(c.trim()),h=new Uint8Array(l.length);for(let u=0;u<l.length;u++)h[u]=l.charCodeAt(u);return h.buffer}var Kp=Rt(()=>{});function Vu(i){let e=new Map,t=new Map,n=i.clone();return Jp(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Jp(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Jp(i.children[n],e.children[n],t)}var jp=Rt(()=>{});function em(i){if(i.userData.avg)return i.userData.avg;try{let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d");t.drawImage(i.image,0,0,64,64);let n=t.getImageData(0,0,64,64).data,s=0,r=0,o=0,a=0,c=0,l=0;for(let h=0;h<n.length;h+=4)n[h+3]>200&&(c+=n[h]+n[h+1]+n[h+2],l++);c/=Math.max(1,l);for(let h=0;h<n.length;h+=4)n[h+3]>200&&n[h]+n[h+1]+n[h+2]>c&&(s+=n[h],r+=n[h+1],o+=n[h+2],a++);i.userData.avg=new Re().setRGB(s/a/255,r/a/255,o/a/255,ct)}catch{i.userData.avg=new Re(.8,.6,.5)}return i.userData.avg}function ob(i,e){for(let t of e){let n=gc(t),s=i.find(r=>gc(r.name)===n);if(s)return s}return null}function ab(i,e){let n=i.toLowerCase().match(/^(body|face)_([a-z0-9]+?)(?:_(min|max|neg|pos|down|up))?$/);if(!n)return null;let[,s,r,o]=n,a=null;if(s==="body")a=r==="height"?null:e.sliders[r];else if(e.faceValues[r]!=null)a=e.faceValues[r];else{if(e.faceShapes&&r in rb)return e.faceShapes[r]??0;if(e.facePresets.includes(r))return r===e.facePreset?1:0}return a==null?null:o==="max"||o==="pos"||o==="up"?Math.max(0,(a-.5)*2):o==="min"||o==="neg"||o==="down"?Math.max(0,(.5-a)*2):a}function nm(i,e,t,n={}){let s=Vu(i);s.name="skinned-body",e.root.add(s);let r=z=>{let le=(z.name||"").toLowerCase(),G=z.clone();if(le.startsWith("skin")){let $=new Re(t.skin);if(G.map){let I=em(G.map),Ee=(ye,me)=>.85*ye/Math.max(.02,me),fe=[Ee($.r,I.r),Ee($.g,I.g),Ee($.b,I.b)],ve=Math.min(1,3/Math.max(...fe));G.color.setRGB(fe[0]*ve,fe[1]*ve,fe[2]*ve)}else G.color.copy($);G.roughness=Math.max(G.roughness??.6,.55)}else if(le.startsWith("iris")||le.startsWith("eye_iris"))G.color.set(t.eyes);else if(le.startsWith("hair")||le.startsWith("brow")||le.startsWith("beard"))if(G.map){let $=em(G.map),I=new Re(t.hair);G.color.setRGB(I.r/Math.max(.05,$.r),I.g/Math.max(.05,$.g),I.b/Math.max(.05,$.b))}else G.color.set(t.hair);return G},o=(z,le,G,$)=>{let I=z.onBeforeCompile;z.onBeforeCompile=(Ee,fe)=>{I?.call(z,Ee,fe),Ee.uniforms.uRimColor={value:new Re(le)},Ee.uniforms.uRim={value:G},Ee.fragmentShader=`uniform vec3 uRimColor; uniform float uRim;
`+Ee.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        { float f = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), ${$.toFixed(1)});
          totalEmissiveRadiance += uRimColor * f * uRim * diffuseColor.rgb; }`)},z.customProgramCacheKey=()=>`rim-${$}-${z.name}`,z.needsUpdate=!0},a=[];s.traverse(z=>{if(z.isMesh){z.castShadow=!0,z.receiveShadow=!0,z.frustumCulled=!1,z.material=Array.isArray(z.material)?z.material.map(r):r(z.material);for(let le of[z.material].flat()){let G=(le.name||"").toLowerCase();G.startsWith("skin")&&(le.roughness=.5,le.emissive=new Re(t.skin).multiplyScalar(.05),o(le,"#ffd2b0",.55,2.5)),(G.startsWith("cloth")||G.startsWith("leather"))&&o(le,"#fff0d8",.3,3)}a.push(z)}}),s.updateMatrixWorld(!0);let c=new pn().setFromObject(s,!0),l=c.max.y-c.min.y;l>.2&&s.scale.multiplyScalar(t.height/l),s.position.y-=c.min.y*(t.height/l);for(let z of a)if(z.morphTargetDictionary)for(let[le,G]of Object.entries(z.morphTargetDictionary)){let $=ab(le,t);$!=null&&(z.morphTargetInfluences[G]=$)}let h=[];s.traverse(z=>{z.isBone&&h.push(z)});let u={};for(let[z,le]of Object.entries(Qp))u[z]=ob(h,le);if(!u.hips||!u.upperL||!u.thighL)return console.warn("skinned body: rig not recognised",h.map(z=>z.name)),s.removeFromParent(),null;let d=u.head;e.root.updateMatrixWorld(!0);let f=e.root.getWorldQuaternion(new Ct).invert(),p=new Xe().copy(e.root.matrixWorld).invert(),y=z=>f.clone().multiply(z.getWorldQuaternion(new Ct)),g=z=>z.getWorldPosition(new P).applyMatrix4(p),m=new Map;for(let z of h)m.set(z,{local:z.quaternion.clone(),rs:y(z),pos:z.position.clone()});let _={};for(let z of Object.keys(Qp))_[z]=new Ct;for(let[z,le]of Object.entries(ib)){if(!u[z]||!u[le])continue;let G=g(u[le]).sub(g(u[z])).normalize();_[z].setFromUnitVectors(G,new P(0,-1,0))}for(let[z,le]of Object.entries(sb))_[z].copy(_[le]);let b=new Map(Object.entries(u).filter(([,z])=>z).map(([z,le])=>[le,z])),v=u.hips.parent,N=new Ke().setFromMatrix4(new Xe().multiplyMatrices(p,v.matrixWorld)).invert(),C=new P(0,e.hipY*e.S,0);for(let z of[n.hair,n.beard]){if(!z)continue;let le=Vu(z),G=!1;if(le.traverse($=>{$.isSkinnedMesh&&(G=!0)}),le.traverse($=>{$.isMesh&&($.castShadow=!0,$.frustumCulled=!1,$.material=Array.isArray($.material)?$.material.map(r):r($.material),$.material&&!Array.isArray($.material)&&!/^(hair|brow|beard)/i.test($.material.name||"")&&$.material.color.set(t.hair),$.material&&!Array.isArray($.material)&&($.material.roughness=.42,$.material.metalness=0,$.material.side=bt,o($.material,"#ffe6c8",.7,3)))}),G){let $=new Map(h.map(I=>[I.name,I]));le.traverse(I=>{if(!I.isSkinnedMesh)return;let Ee=I.skeleton.bones.map(fe=>$.get(fe.name)??fe);I.bind(new Cr(Ee,I.skeleton.boneInverses),I.bindMatrix)}),s.add(le)}else d&&(s.add(le),s.updateMatrixWorld(!0),d.attach(le))}let L={},D=z=>{let le=new nt;return le.name=`anchor-${z}`,e.root.add(le),L[z]=le,le},E=(z,le)=>{if(!z)return;let G=L[le]??D(le),$=z.position.clone(),I=z.quaternion.clone(),Ee=z.scale.clone();G.add(z),z.position.copy($),z.quaternion.copy(I),z.scale.copy(Ee)};for(let[z,le]of e.carried)E(z,le);e.rig.traverse(z=>{z.isMesh&&(z.visible=!1)});let w=(z,le)=>({k:z,c:2*Math.sqrt(z)*le,s:null,v:new P}),U=(z,le,G)=>{if(!z.s||G<=0)return z.s=le.clone(),z.v.set(0,0,0),new P;let $=Math.max(1,Math.ceil(G/(1/120))),I=G/$;for(let Ee=0;Ee<$;Ee++){let fe=le.clone().sub(z.s).multiplyScalar(z.k).addScaledVector(z.v,-z.c);z.v.addScaledVector(fe,I),z.s.addScaledVector(z.v,I)}return z.s.clone().sub(le)},F=h.filter(z=>/^breast_[lr]$/i.test(gc(z.name))).map(z=>({b:z,sp:w(150,.18)})),H=[];for(let z of s.children)z.traverse?.(le=>{le.isMesh&&/hair/i.test(le.name)&&!/cap|scalp/i.test(le.name)&&H.push(le)});let K=w(40,.35),J={uSway:{value:new P},uTime:{value:0},uTop:{value:0},uLen:{value:.45}},j=i.animations??[];for(let z of j.length?[]:H){z.geometry.computeBoundingBox(),J.uTop.value=z.geometry.boundingBox.max.y-.1,J.uLen.value=Math.max(.2,(z.geometry.boundingBox.max.y-z.geometry.boundingBox.min.y)*.8);let le=z.material,G=le.onBeforeCompile;le.onBeforeCompile=($,I)=>{G?.call(le,$,I),Object.assign($.uniforms,J),$.vertexShader=`uniform vec3 uSway; uniform float uTime; uniform float uTop; uniform float uLen;
`+$.vertexShader.replace("#include <skinning_vertex>",`#include <skinning_vertex>
        { float w = clamp((uTop - position.y) / uLen, 0.0, 1.0); w *= w;
          transformed += (uSway + vec3(sin(uTime * 2.1 + position.y * 5.0), 0.0, cos(uTime * 1.7 + position.y * 4.0)) * 0.008) * w; }`)},le.customProgramCacheKey=()=>"hair-sway-rim",le.needsUpdate=!0}let ae=new Ct,W=new Ct,x=new P,M=new Map,B=j.length?new sc(s):null,te={};if(B)for(let z of["idle","walk","run"]){let le=j.find(G=>G.name.toLowerCase()===z);if(le){let G=B.clipAction(le);G.play(),G.setEffectiveWeight(z==="idle"?1:0),te[z]={a:G,w:z==="idle"?1:0}}}let we=h.filter(z=>/^(breast_|hair_)/i.test(gc(z.name))),Y=[u.shoulderL,u.shoulderR].filter(Boolean),ne=new Map;for(let z of h){let le=z,G=!1;for(;le;){if(Y.includes(le)){G=!0;break}le=le.parent}ne.set(z,G)}let ge={body:B?0:1,arms:B?0:1},de=new Map;for(let[z,le]of Object.entries(u))le&&de.set(z,_[z].clone().multiply(m.get(le).rs).invert());let Ie=0;function Ue(z=0,le={}){if(Ie+=z,B){let ve=le.moving?le.speed<2.4&&te.walk?"walk":"run":"idle";for(let[me,Ae]of Object.entries(te))Ae.w+=((me===ve?1:0)-Ae.w)*(1-Math.exp(-z*10)),Ae.a.setEffectiveWeight(Ae.w);te.run&&(te.run.a.timeScale=Math.max(.6,(le.speed??3.6)/3.6)),te.walk&&(te.walk.a.timeScale=Math.max(.6,(le.speed??1.4)/1.4)),B.update(z);let ye=1-Math.exp(-z*12);ge.body+=((le.codeBody?1:0)-ge.body)*ye,ge.arms+=((le.codeArms||le.codeBody?1:0)-ge.arms)*ye}e.root.updateMatrixWorld(!0),f.copy(e.root.getWorldQuaternion(ae)).invert(),p.copy(e.root.matrixWorld).invert(),M.clear();let G=ve=>{let ye=ve.parent;if(M.has(ye))return M.get(ye);let me=f.clone().multiply(ye.getWorldQuaternion(new Ct));return M.set(ye,me),me},$=ve=>{let ye=m.get(ve),me=b.get(ve);if(ye&&me){let R=f.clone().multiply(e.joints[me].getWorldQuaternion(W)).multiply(_[me]).multiply(ye.rs),S=G(ve).clone().invert().multiply(R);B?ve.quaternion.slerp(S,ne.get(ve)?ge.arms:ge.body):z>0?ve.quaternion.slerp(S,1-Math.exp(-z*22)):ve.quaternion.copy(S),M.set(ve,G(ve).clone().multiply(ve.quaternion))}else ye&&(B?ve.quaternion.slerp(ye.local,ne.get(ve)?ge.arms:ge.body):ve.quaternion.copy(ye.local),M.set(ve,G(ve).clone().multiply(ve.quaternion)));for(let Ae of ve.children)Ae.isBone&&$(Ae)},I=e.joints.hips.getWorldPosition(x).applyMatrix4(p).sub(C),Ee=m.get(u.hips).pos.clone().add(I.applyMatrix3(N));B?u.hips.position.lerp(Ee,ge.body):u.hips.position.copy(Ee);let fe=u.hips;for(;fe.parent&&fe.parent.isBone;)fe=fe.parent;$(fe),s.updateMatrixWorld(!0);for(let ve of B?[]:F){let ye=ve.b.parent,me=ye.localToWorld(m.get(ve.b).pos.clone()),Ae=U(ve.sp,me,z).clampLength(0,.035*s.scale.x),R=new Xe().copy(ye.matrixWorld).invert(),S=new P().applyMatrix4(R),T=Ae.clone().applyMatrix4(R);ve.b.position.copy(m.get(ve.b).pos).add(T.sub(S).multiplyScalar(.85))}if(F.length&&s.updateMatrixWorld(!0),!B&&H.length&&d){let ve=U(K,d.getWorldPosition(new P),z).clampLength(0,.12),ye=H[0],me=new Xe().copy(ye.matrixWorld).invert(),Ae=new P().applyMatrix4(me),R=ve.applyMatrix4(me);J.uSway.value.copy(R.sub(Ae)).multiplyScalar(1.4),J.uTime.value=Ie}for(let[ve,ye]of Object.entries(L)){let me=u[ve],Ae=e.joints[ve];!me||!Ae||(ye.position.copy(g(me)),ye.quaternion.copy(M.get(me)??y(me)).multiply(de.get(ve)),ye.scale.setScalar(e.S))}}return{body:s,sync:Ue,bones:u,head:d,hasClips:!!B}}var Qp,ib,sb,rb,tm,gc,im=Rt(()=>{ci();jp();Qp={hips:["pelvis","Hips"],spine:["spine_01","Spine"],chest:["spine_02","Spine1"],neck:["neck_01","Neck"],head:["head","Head"],shoulderL:["clavicle_l","LeftShoulder"],upperL:["upperarm_l","LeftArm"],foreL:["lowerarm_l","LeftForeArm"],handL:["hand_l","LeftHand"],shoulderR:["clavicle_r","RightShoulder"],upperR:["upperarm_r","RightArm"],foreR:["lowerarm_r","RightForeArm"],handR:["hand_r","RightHand"],thighL:["thigh_l","LeftUpLeg"],shinL:["calf_l","LeftLeg"],footL:["foot_l","LeftFoot"],thighR:["thigh_r","RightUpLeg"],shinR:["calf_r","RightLeg"],footR:["foot_r","RightFoot"]},ib={upperL:"foreL",foreL:"handL",upperR:"foreR",foreR:"handR",thighL:"shinL",shinL:"footL",thighR:"shinR",shinR:"footR"},sb={handL:"foreL",handR:"foreR",footL:"shinL",footR:"shinR"},rb={round:1,square:1,heart:1,long:1,diamond:1},tm={stern:{square:.7},noble:{long:.6,diamond:.2},rugged:{square:1},young:{round:.6,heart:.2},weathered:{diamond:.7,long:.2},sharp:{diamond:.5,heart:.4},gentle:{round:.6},fierce:{diamond:.6},regal:{long:.6,heart:.2},youthful:{heart:.7,round:.3},strong:{square:.6},sly:{heart:.6,diamond:.3}};gc=i=>i.toLowerCase().replace(/^mixamorig\d*[:_]?/,"").replace(/^def[-_]/,"")});function yc(i,e,t,n=14){let s=[];for(let o=0;o<=10;o++){let a=o/10,c=Math.sin(a*Math.PI)*.12,l=Bt.lerp(e,t,a)*(1+c);s.push(new Me(l,-a*i))}for(let o=1;o<=4;o++){let a=o/4*Math.PI/2;s.unshift(new Me(Math.max(.001,e*Math.cos(a)),e*Math.sin(a))),s.push(new Me(Math.max(.001,t*Math.cos(a)),-i-t*Math.sin(a)))}return new ts(s.reverse(),n)}function Fo(i,e=20){return new ts(i.map(([t,n])=>new Me(t,n)),e)}function cb(i,e,t){let n=document.createElement("canvas");n.width=n.height=128;let s=n.getContext("2d");s.fillStyle=i,s.fillRect(0,0,128,128);for(let o=0;o<30;o++){s.strokeStyle=o%2?e:t,s.globalAlpha=.12,s.lineWidth=1+Math.random()*2,s.beginPath();let a=Math.random()*128;s.moveTo(0,a),s.lineTo(128,a+(Math.random()-.5)*6),s.stroke()}for(let o=0;o<16;o++){s.strokeStyle=e,s.globalAlpha=.1,s.beginPath();let a=Math.random()*128;s.moveTo(a,0),s.lineTo(a+(Math.random()-.5)*8,128),s.stroke()}s.globalAlpha=.6,s.strokeStyle=e,s.setLineDash([3,3]),s.beginPath(),s.moveTo(0,6),s.lineTo(128,6),s.moveTo(0,122),s.lineTo(128,122),s.stroke();let r=new an(n);return r.colorSpace=ct,r.wrapS=r.wrapT=rn,r}function Bo(i="male"){let e=i==="female";return{sex:i,name:"",height:.5,sliders:{build:e?.4:.65,weight:.35,shoulders:e?.4:.6,chest:.5,hips:e?.6:.4,legs:.55},face:0,jaw:null,nose:null,brow:null,hair:0,hairColor:e?4:1,facialHair:e?0:2,skin:e?2:4,eyes:e?2:0}}function hb(i){let e=i.sex==="female",t={...Bo(i.sex).sliders,...i.sliders||{}},n=(a,c,l)=>a+(c-a)*l,r={...tn.faces[i.sex][i.face??0][1]};for(let a of["jaw","nose","brow"])i[a]!=null&&(r[a]=i[a]);let o=tn.hair[i.sex];return{female:e,height:e?n(1.6,1.82,i.height??.5):n(1.74,1.98,i.height??.5),skin:tn.skins[i.skin??4],hair:tn.hairColors[i.hairColor??1],eyes:tn.eyes[i.eyes??0],hairStyle:o[(i.hair??0)%o.length][0],facialHair:e?"none":tn.facialHair[i.facialHair??0][0],face:r,shoulders:(e?.205:.25)*n(.9,1.14,t.shoulders),chestR:(e?.165:.2)*n(.92,1.1,t.chest)*n(.96,1.08,t.weight),bust:e?n(.85,1.15,t.chest):1,waistR:(e?.118:.15)*n(.88,1.32,t.weight),hipsR:(e?.17:.16)*n(.9,1.12,t.hips)*n(.97,1.1,t.weight),armR:(e?.05:.062)*n(.86,1.22,t.build)*n(.96,1.1,t.weight),legR:(e?.086:.09)*n(.9,1.15,t.build)*n(.96,1.1,t.weight),legScale:n(.93,1.07,t.legs),muscle:t.build,cloth:i.outfit==="warden"?["#2f7f86","#1a4a4f","#6fc0c4"]:["#b89a70","#6e5434","#dcc6a0"],tunic:i.outfit==="warden"}}function ub(i,e){let t=new Re(i);return t.multiplyScalar(e),`#${t.getHexString()}`}function ko(i,{shieldModel:e=null,bodies:t=null}={}){let n=i==="warden"?lb:i,s=hb(n);s.skinDark=ub(s.skin,.62);let r=s.height/1.86,o=new nt,a=new nt;a.scale.setScalar(r),o.add(a);let c=new Je({color:s.skin,roughness:.68,metalness:0,emissive:new Re(s.skin).multiplyScalar(.035)}),l=cb(...s.cloth),h=new Je({map:l,roughness:.95,side:bt}),u=new Je({color:"#5a3a22",roughness:.8}),d=new Je({color:s.hair,roughness:.7}),f=new Je({color:"#1a1210",roughness:.4}),p=new Je({color:"#f4efe6",roughness:.3}),y=new Je({color:s.eyes,roughness:.3}),g=new Je({color:"#d9a632",roughness:.35,metalness:.8}),m=[c,h,u,d,f,p,y,g],_=(Q,ee,pe,xe=[0,0,0],be=[0,0,0],ue=[1,1,1])=>{let Te=new $e(Q,ee);return Te.position.set(...xe),Te.rotation.set(...be),Te.scale.set(...ue),Te.castShadow=!0,Te.receiveShadow=!0,pe.add(Te),Te},b=(Q,ee,pe,xe)=>{let be=new nt;return be.position.set(ee,pe,xe),Q.add(be),be},v=Q=>Q,N=.44*s.legScale,C=.42*s.legScale,L=N+C+.12,D=b(a,0,L,0),E=s.female?[[.001,-.15],[.12,-.14],[s.hipsR,-.06],[s.hipsR*.99,-.01],[s.waistR*.9,.05],[.001,.06]]:[[.001,-.15],[.12,-.14],[s.hipsR,-.05],[s.hipsR*.97,-.01],[s.waistR*.9,.05],[.001,.06]];_(v(Fo(E),-.15,.1),c,D,[0,0,0],[0,0,0],[1.18,1,.82]);let w=[];for(let Q of[1,-1]){let ee=b(D,Q*s.hipsR*.6,-.06,0);_(v(yc(N,s.legR*1.15,s.legR*.76),-N,0),c,ee);let pe=b(ee,0,-N,0);_(v(yc(C,s.legR*.74,s.legR*.5),-C,0),c,pe);let xe=b(pe,0,-C-.01,0);_(new at(s.legR*.64,s.legR*.7,.14,18),u,pe,[0,-C+.06,0]),_(new $n(s.legR*.55,.15,4,12),u,xe,[0,-.03,.06],[Math.PI/2,0,0],[1,1,.6]),w.push({thigh:ee,shin:pe,foot:xe,sx:Q})}_(new An(s.hipsR*.98,.022,6,24),u,D,[0,.02,0],[Math.PI/2,0,0],[1.2,.86,1]),_(new je(.05,.05,.02),g,D,[0,.02,s.hipsR*.86]);let U=_(Fo([[.001,-.125],[s.hipsR*1,-.12],[s.hipsR*1.06,-.05],[s.hipsR*1.04,0]],20),h,D,[0,0,0],[0,0,0],[1.2,1,.86]);U.material=h;let F=new qt(s.female?.2:.22,s.female?.3:.36,1,4);F.translate(0,-(s.female?.15:.18),0);let H=b(D,0,0,s.hipsR*.9);_(F,h,H,[0,0,.01]);let K=b(D,0,0,-s.hipsR*.85);_(F,h,K,[0,0,-.01]);let J=b(D,0,.08,0),j=s.female?[[.001,-.1],[s.waistR*1.02,-.1],[s.waistR,0],[s.waistR*.98,.1],[s.chestR*.95,.26],[s.chestR,.36],[s.chestR*.95,.44],[s.shoulders*.62,.5],[.06,.56],[.001,.57]]:[[.001,-.1],[s.waistR*1.02,-.1],[s.waistR,0],[s.waistR*1.05,.12],[s.chestR*.96,.28],[s.chestR,.4],[s.shoulders*.7,.5],[.07,.57],[.001,.58]],ae=b(J,0,0,0);if(_(v(Fo(j,24),0,.58),c,ae,[0,0,0],[0,0,0],[s.female?1.12:1.22,1,.78]),s.female)_(new We(.1,20,14),c,ae,[0,.35,.07],[0,0,0],[1.45,.8,.55+.25*s.bust]),_(new We(.104,20,14,0,Math.PI*2,Math.PI*.22,Math.PI*.5),h,ae,[0,.352,.072],[0,0,0],[1.47,.86,.57+.25*s.bust]),_(Fo([[s.chestR*1,.3],[s.chestR*1.04,.33],[s.chestR*1.04,.39],[s.chestR*.99,.415]],24),h,ae,[0,0,0],[0,0,0],[1.13,1,.82]);else for(let Q of[-1,1])_(new We(.1,16,12),c,ae,[Q*.08,.38,.095+s.muscle*.012],[0,Q*.25,0],[1.2,.68,.3+s.muscle*.18]);if(s.tunic){_(Fo([[s.waistR*1.25,-.42],[s.hipsR*1.25,-.1],[s.waistR*1.12,.05],[s.chestR*1.05,.3],[s.chestR*1.06,.42],[s.shoulders*.75,.5],[.09,.57]],24),h,ae,[0,0,0],[0,0,0],[1.22,1,.82]),_(new An(s.waistR*1.1,.03,6,24),u,ae,[0,.03,0],[Math.PI/2,0,0],[1.22,.85,1]);let Q=new qt(.62,1.05,1,6);Q.translate(0,-.52,0);let ee=b(ae,0,.53,-.16);_(Q,new Je({color:"#6b2a1e",roughness:.95,side:bt}),ee,[0,0,0],[.12,0,0])}_(new We(.1,18,12),c,ae,[0,.49,-.015],[0,0,0],[s.shoulders*9.2,s.female?.55:.75,.95]);let W=b(ae,0,.55,0);_(v(new at(s.female?.05:.068,s.female?.058:.08,.12,12),-.06,.06),c,W,[0,.04,0]);let x=b(W,0,.1,.01),M=s.female?.112:.122;_(v(new We(M,22,16),-M,M),c,x,[0,M*.95,0],[0,0,0],[.9,1.06,.98]);let B=s.face;_(v(new We(M*.7,14,10),-.1,.1),c,x,[0,M*(.42-B.chin*.1),M*(.28+B.chin*.1)],[0,0,0],[(s.female?.85:.98)+B.jaw*.3,.75+B.chin*.15,.9]);for(let Q of[-1,1])_(v(new We(M*.32,10,8),-.05,.05),c,x,[Q*M*.5,M*.92,M*.62],[0,0,0],[1,.7,.7]);let te=.8+B.nose*.5;_(v(new Pt(.017*te,.05*te,6),-.03,.03),c,x,[0,M*.88,M*.94],[Math.PI/2.3,0,0]),_(v(new We(.014*te,8,6),-.02,.02),c,x,[0,M*.78,M*.98]);for(let Q of[-1,1])_(v(new We(.026,8,6),-.03,.03),c,x,[Q*M*.9,M*.95,0],[0,0,0],[.5,1,.8]);let we=.85+B.eye*.4;for(let Q of[-1,1])_(new We(.022*we,10,8),p,x,[Q*.043,M*1.08,M*.8],[0,0,0],[1.1,.8,.5]),_(new We(.0135*we,8,6),y,x,[Q*.043,M*1.08,M*.85]),_(new We(.006*we,6,4),f,x,[Q*.043,M*1.08,M*.86+.006]),_(new je(.052,(s.female?.01:.015)+B.brow*.006,.016),d,x,[Q*.045,M*(1.28-B.brow*.06),M*.86],[0,0,Q*(-.25+B.brow*.45)*(s.female?.5:1)]);_(new je(.045,.011,.01),s.female?new Je({color:"#b5524a"}):f,x,[0,M*.58,M*.92]);let Y=[],ne=s.hairStyle,ge=Q=>new We(M*1.07,22,12,0,Math.PI*2,0,Math.PI*Q),de=(Q,ee,pe,xe,be)=>{let ue=b(x,Q,ee,pe);for(let Te=0;Te<xe;Te++){let Be=b(ue,0,Te===0?0:-be*1.9,0);_(new We(be*(1-Te*.07),10,8),d,Be,[0,-be*.9,0],[0,0,0],[1,1.25,1]),Y.push(Be),ue=Be}_(new An(be*.45,be*.18,6,10),g,ue,[0,-be*2,0],[Math.PI/2,0,0])},Ie=null;ne!=="shaved"?Ie=_(ge(ne==="bob"||ne==="long"?.62:.55),d,x,[0,M*1.05,-.01],[-.25,0,0],[.95,1.05,1.04]):Ie=_(ge(.5),new Je({color:s.hair,roughness:.9,transparent:!0,opacity:.35}),x,[0,M*1,0],[-.2,0,0],[.92,1.02,1]);let Ue=()=>_(new We(M*.98,14,8,0,Math.PI*2,Math.PI*.4,Math.PI*.3),d,x,[0,M*.95,-.02],[0,0,0],[1,1,1.02]);switch(ne){case"short":Ue();break;case"crop":Ue(),_(new We(M*.55,10,8),d,x,[M*.25,M*1.75,M*.55],[.3,0,.5],[1.6,.5,.8]);break;case"shaved":break;case"tied":Ue(),_(new We(.035,8,6),d,x,[0,M*1.15,-M*1.02]),de(0,M*1.1,-M*1.05,3,.03);break;case"topknot":Ue(),_(new We(.05,10,8),d,x,[0,M*2.08,-M*.25],[0,0,0],[1,1.2,1]),_(new An(.028,.009,6,10),g,x,[0,M*1.98,-M*.22],[Math.PI/2,0,0]);break;case"long":_(new We(M*.6,10,8),d,x,[M*.35,M*1.6,M*.55],[0,0,.6],[1.4,.45,.6]);for(let Q of[-1,1])_(new $n(M*.32,M*(s.female?2.2:1.5),4,8),d,x,[Q*M*.82,M*(s.female?.25:.5),-M*.2],[.1,0,Q*.1]);_(new $n(M*.75,M*(s.female?2:1.3),4,10),d,x,[0,M*(s.female?.4:.6),-M*.55],[.12,0,0],[1.15,1,.55]);break;case"braid":_(new We(M*.6,10,8),d,x,[M*.35,M*1.55,M*.6],[0,0,.6],[1.4,.45,.6]);for(let Q of[-1,1])_(new $n(M*.3,M*1.2,4,8),d,x,[Q*M*.82,M*.6,-M*.15],[0,0,Q*.1]);de(0,M*1.1,-M*.95,6,.045);break;case"ponytail":_(new We(.04,8,6),d,x,[0,M*1.75,-M*.85]),de(0,M*1.7,-M*1,5,.05);break;case"bob":_(new $n(M*.85,M*.5,4,14),d,x,[0,M*.85,-M*.12],[0,0,0],[1.12,1,.98]),_(new We(M*.6,10,8),d,x,[-M*.3,M*1.6,M*.6],[0,0,-.5],[1.4,.45,.6]);break;case"twin":_(new We(M*.6,10,8),d,x,[0,M*1.6,M*.62],[0,0,0],[1.6,.4,.6]),de(M*.75,M*.9,-M*.35,5,.036),de(-M*.75,M*.9,-M*.35,5,.036);break;case"bun":Ue(),_(new We(.065,12,10),d,x,[0,M*1.5,-M*1.05]),_(new An(.045,.01,6,14),g,x,[0,M*1.5,-M*.98]);break}let z=s.facialHair;if(z==="stubble"&&_(new We(M*.74,14,10,0,Math.PI*2,Math.PI*.4,Math.PI*.6),new Je({color:s.hair,transparent:!0,opacity:.4,roughness:1}),x,[0,M*.5,M*.31],[.2,0,0],[1.08+B.jaw*.25,.92,1]),(z==="short"||z==="full")&&_(new We(M*.7,14,10,0,Math.PI*2,Math.PI*.35,Math.PI*.65),d,x,[0,M*(z==="full"?.42:.52),M*.32],[.2,0,0],[1.08+B.jaw*.25,z==="full"?1.35:.95,1.02]),z==="full"||z==="moustache"||z==="goatee"||z==="short")for(let Q of[-1,1])_(new $n(.012,.035,3,6),d,x,[Q*.025,M*.66,M*.97],[0,0,Q*(z==="moustache"?1.1:1.3)]);z==="goatee"&&_(new Pt(.03,.08,8),d,x,[0,M*.26,M*.72],[Math.PI+.3,0,0]),Ie.castShadow=!0;let le=[];for(let Q of[1,-1]){let ee=b(ae,Q*s.shoulders,.48,-.01);_(new We(s.armR*1.18,16,12),c,ee,[-Q*.01,-.025,0],[0,0,0],[1,1.15,1]);let pe=b(ee,0,0,0);_(v(yc(.29,s.armR*1.12,s.armR*.86),-.3,0),c,pe);let xe=b(pe,0,-.29,0);_(v(yc(.27,s.armR*.84,s.armR*.62),-.28,0),c,xe),_(new at(s.armR*.8,s.armR*.78,.07,18),u,xe,[0,-.23,0]);let be=b(xe,0,-.29,0);_(new We(s.armR*.95,14,10),c,be,[0,-.035,.005],[0,0,0],[.62,1.05,1]),_(new $n(s.armR*.42,s.armR*.9,4,10),c,be,[0,-.085,.02],[.5,0,0],[.75,1,1.5]),_(new $n(s.armR*.24,s.armR*.6,4,8),c,be,[-Q*s.armR*.45,-.05,s.armR*.55],[.6,0,Q*.4]),le.push({shoulder:ee,upper:pe,fore:xe,hand:be,sx:Q})}let[G,$]=le,[I,Ee]=w,fe=db();fe.visible=!1,$.hand.add(fe),fe.position.set(0,-.05,.02);let ve=new nt;if(ve.visible=!1,G.fore.add(ve),e){let Q=e.clone(!0);Q.traverse(ee=>{ee.isMesh&&(ee.castShadow=!0,ee.frustumCulled=!1)}),Q.quaternion.setFromEuler(new jt(Math.PI/2,Math.PI/2,0,"XYZ")),Q.scale.setScalar(.72),Q.position.set(.075,0,0),ve.add(Q),ve.position.set(.02,-.17,0)}let ye=new $e(new Pr(.22,.27,32),new Et({color:"#7ff0ff",transparent:!0,opacity:0,side:bt,depthWrite:!1}));ye.rotation.y=Math.PI/2,ye.position.set(.14,-.17,0),G.fore.add(ye);let me={phase:0,t:0,act:null,actT:0,actDur:1,dead:0,wasDead:!1,breathe:0,hasSword:!1,hasShield:!1,swayV:0,sway:0},Ae=Q=>Q*Q*(3-2*Q),R=(Q,ee)=>{if(ee<=Q[0][0])return Q[0][1];for(let pe=1;pe<Q.length;pe++)if(ee<=Q[pe][0]){let xe=Q[pe-1],be=Q[pe];return xe[1]+(be[1]-xe[1])*Ae((ee-xe[0])/(be[0]-xe[0]))}return Q[Q.length-1][1]};function S(Q,{duration:ee}={}){let pe={swing:.6,punch:.4,cleave:.5,bash:.35,roar:.6,hit:.35,charge:.4,give:.9,wave:1.4};me.act=Q,me.actT=0,me.actDur=ee??pe[Q]??.5}function T(){for(let Q of[D,J,ae,W,x,H,K])Q.rotation.set(0,0,0);for(let Q of le)Q.shoulder.rotation.set(0,0,0),Q.upper.rotation.set(0,0,0),Q.fore.rotation.set(0,0,0),Q.hand.rotation.set(0,0,0);for(let Q of w)Q.thigh.rotation.set(0,0,0),Q.shin.rotation.set(0,0,0),Q.foot.rotation.set(0,0,0);D.position.set(0,L,0),a.rotation.set(0,0,0),a.position.set(0,0,0)}function V(Q,ee={}){k(Q,ee),se&&se.sync(Q,{moving:!!ee.moving&&!ee.dead,speed:(ee.speed??1)*4.5,codeBody:!!(me.act||ee.blocking||ee.stunned||ee.dead||ee.dashing),codeArms:me.hasSword||me.hasShield})}function k(Q,ee){T(),me.t+=Q;let pe=s.female?.13:.2;if(ee.dead){me.dead=Math.min(1,me.dead+Q/.7);let ue=Ae(me.dead);a.rotation.x=-ue*Math.PI/2*.98,a.position.y=ue*.12,a.position.z=-ue*.25,G.upper.rotation.z=pe+ue*.9,$.upper.rotation.z=-pe-ue*.9,I.thigh.rotation.x=-ue*.15,Ee.thigh.rotation.x=ue*.1;return}me.dead=0;let xe=ee.moving?Math.max(.35,ee.speed??1):0,be=(ee.combat||me.hasSword)&&!s.tunic;if(xe>0){me.phase+=Q*(ee.dashing?22:10.5*xe);let ue=me.phase,Te=Math.sin(ue),Be=Math.cos(ue),ot=ee.blocking?.45:.75;I.thigh.rotation.x=-Te*ot,Ee.thigh.rotation.x=Te*ot,I.shin.rotation.x=.15+Math.max(0,Be)*1.1*ot,Ee.shin.rotation.x=.15+Math.max(0,-Be)*1.1*ot,I.foot.rotation.x=-I.thigh.rotation.x*.3,Ee.foot.rotation.x=-Ee.thigh.rotation.x*.3,D.position.y=L-.03+Math.abs(Be)*.06,D.rotation.y=Te*.12,ae.rotation.y=-Te*.2,J.rotation.x=.12*ot,G.upper.rotation.x=Te*.7,$.upper.rotation.x=-Te*.7,G.fore.rotation.x=-.6-Math.max(0,-Te)*.5,$.fore.rotation.x=-.6-Math.max(0,Te)*.5,G.upper.rotation.z=pe*.6,$.upper.rotation.z=-pe*.6,H.rotation.x=-.25-Math.abs(Te)*.25,K.rotation.x=.25+Math.abs(Te)*.2,me.hasSword&&($.upper.rotation.x=-.25-Te*.35,$.fore.rotation.x=-.9),s.female&&!ee.dashing&&(D.rotation.z=Te*.09,D.rotation.y=Te*.2,ae.rotation.y=-Te*.24,ae.rotation.z=-Te*.05,J.rotation.x=.06*ot,x.rotation.z=Te*.03,G.upper.rotation.x=Te*.5,me.hasSword||($.upper.rotation.x=-Te*.5),G.upper.rotation.z=pe*.9,$.upper.rotation.z=-pe*.9,G.fore.rotation.x=-.45-Math.max(0,-Te)*.35,me.hasSword||($.fore.rotation.x=-.45-Math.max(0,Te)*.35))}else{me.breathe+=Q*1.9;let ue=Math.sin(me.breathe);if(ae.scale.set(1,1,1+ue*.012),ae.rotation.x=-ue*.015,G.upper.rotation.z=pe+ue*.02,$.upper.rotation.z=-pe-ue*.02,G.fore.rotation.x=-.28,$.fore.rotation.x=-.28,G.fore.rotation.z=-.08,$.fore.rotation.z=.08,be)I.thigh.rotation.z=.08,Ee.thigh.rotation.z=-.08,I.thigh.rotation.x=-.12,Ee.thigh.rotation.x=.1,I.shin.rotation.x=.2,Ee.shin.rotation.x=.15,D.position.y=L-.02,D.rotation.y=-.12,ae.rotation.y=.1,me.hasSword&&($.upper.rotation.x=-.35,$.upper.rotation.z=-.18,$.fore.rotation.x=-1),me.hasShield&&(G.upper.rotation.x=-.3,G.upper.rotation.z=.3,G.fore.rotation.x=-1.2,G.fore.rotation.y=-.4);else if(s.female){let Te=Math.sin(me.t*.7)*.5+.5;D.rotation.z=.02+Te*.06,D.position.x=(Te-.5)*.03,Ee.thigh.rotation.z=-.03-Te*.05,I.shin.rotation.x=.05+Te*.12,I.thigh.rotation.x=-.03-Te*.08,ae.rotation.z=-.01-Te*.04,x.rotation.z=.02-Te*.03,x.rotation.y=Math.sin(me.t*.37)*.08}s.tunic&&(G.upper.rotation.z=.12,$.upper.rotation.z=-.12)}if(ee.blocking&&(G.upper.rotation.set(-1.2,0,.55),G.fore.rotation.set(-.9,-.6,0),J.rotation.x=.1),ee.stunned&&(J.rotation.x=.4,x.rotation.x=.35,G.upper.rotation.x=.2,$.upper.rotation.x=.2,D.position.y=L-.08,I.shin.rotation.x=.5,Ee.shin.rotation.x=.5,I.thigh.rotation.x=-.4,Ee.thigh.rotation.x=-.4),me.act){me.actT+=Q;let ue=Math.min(1,me.actT/me.actDur),Te=me.act;if(Te==="swing"||Te==="cleave"){let Be=Te==="cleave";$.upper.rotation.x=R([[0,-.4],[.35,Be?-1.5:-2.6],[.6,Be?-1.3:-.4],[1,-.4]],ue),$.upper.rotation.z=R([[0,-.2],[.35,Be?-1.3:-.6],[.6,Be?.6:.2],[1,-.2]],ue),$.fore.rotation.x=R([[0,-.9],[.35,-1.4],[.6,-.2],[1,-.9]],ue),ae.rotation.y=R([[0,0],[.35,Be?-.7:-.45],[.6,Be?.7:.45],[1,0]],ue),J.rotation.x=R([[0,.05],[.35,-.08],[.6,.25],[1,.05]],ue),Ee.thigh.rotation.x=R([[0,0],[.5,.35],[1,0]],ue),I.thigh.rotation.x=R([[0,0],[.5,-.4],[1,0]],ue),I.shin.rotation.x=R([[0,0],[.5,.35],[1,0]],ue)}else if(Te==="punch"){let Be=Math.floor(me.t*7)%2?G:$;$.upper.rotation.x=R([[0,-.3],[.3,-.2],[.55,-1.55],[1,-.3]],ue),$.fore.rotation.x=R([[0,-1.6],[.3,-2],[.55,-.1],[1,-1.4]],ue),G.upper.rotation.x=-.7,G.fore.rotation.x=-1.8,ae.rotation.y=R([[0,.2],[.3,.4],[.55,-.45],[1,0]],ue)}else Te==="bash"?(G.upper.rotation.set(R([[0,-.6],[.4,-1.5],[1,-.6]],ue),0,.5),G.fore.rotation.set(-.6,-.5,0),J.rotation.x=R([[0,0],[.4,.3],[1,0]],ue),ae.rotation.y=R([[0,0],[.4,.5],[1,0]],ue),a.position.z=R([[0,0],[.4,.25],[1,0]],ue)):Te==="roar"?(G.upper.rotation.z=R([[0,.2],[.3,1.3],[.8,1.3],[1,.2]],ue),$.upper.rotation.z=-G.upper.rotation.z,G.fore.rotation.x=$.fore.rotation.x=R([[0,-.2],[.3,-1.2],[1,-.2]],ue),J.rotation.x=R([[0,0],[.3,-.25],[.8,-.25],[1,0]],ue),x.rotation.x=R([[0,0],[.3,-.4],[.8,-.4],[1,0]],ue)):Te==="hit"?(J.rotation.x=R([[0,0],[.25,-.3],[1,0]],ue),x.rotation.x=R([[0,0],[.25,-.3],[1,0]],ue),a.position.z=R([[0,0],[.25,-.12],[1,0]],ue)):Te==="give"?($.upper.rotation.x=R([[0,0],[.4,-1.3],[.8,-1.3],[1,0]],ue),$.fore.rotation.x=R([[0,0],[.4,-.3],[1,0]],ue)):Te==="wave"?($.upper.rotation.z=R([[0,-.15],[.2,-2.4],[.85,-2.4],[1,-.15]],ue),$.fore.rotation.z=Math.sin(me.actT*12)*.4*(ue>.2&&ue<.85?1:0)):Te==="charge"&&(J.rotation.x=.45,G.upper.rotation.x=-.9,G.fore.rotation.x=-1);ue>=1&&(me.act=null)}if(Y.length){let ue=(xe>0?.6:.1)+ae.rotation.y*.3;me.swayV+=((ue-me.sway)*30-me.swayV*6)*Q,me.sway+=me.swayV*Q,Y.forEach((Te,Be)=>{Te.rotation.x=me.sway*(.25+Be*.05)+Math.sin(me.t*3+Be)*.03,Te.rotation.z=Math.sin(me.phase*.5+Be*.4)*.05*(xe>0?1:.3)})}ye.material.opacity=Math.max(ee.blocking?.85:0,ye.material.opacity-Q*2)}function O(Q,ee=!0){Q==="sword"&&(fe.visible=ee,me.hasSword=ee),Q==="shield"&&(ve.visible=ee,me.hasShield=ee)}function ie(){ye.material.opacity=1}let se=null,he=t&&i!=="warden"?t[s.female?"female":"male"]:null;if(he){let Q=(pe,xe)=>pe&&xe&&xe!=="none"?pe[xe]??null:null,ee=tn.faces[n.sex].map(pe=>pe[0].toLowerCase());se=nm(he,{root:o,rig:a,S:r,hipY:L,joints:{hips:D,spine:J,chest:ae,neck:W,head:x,shoulderL:G.shoulder,upperL:G.upper,foreL:G.fore,handL:G.hand,shoulderR:$.shoulder,upperR:$.upper,foreR:$.fore,handR:$.hand,thighL:I.thigh,shinL:I.shin,footL:I.foot,thighR:Ee.thigh,shinR:Ee.shin,footR:Ee.foot},carried:[[fe,"handR"],[ve,"foreL"],[ye,"foreL"]]},{female:s.female,height:s.height,skin:s.skin,eyes:s.eyes,hair:s.hair,sliders:{...Bo(n.sex).sliders,...n.sliders||{}},faceValues:s.face,facePreset:ee[n.face??0],facePresets:ee,faceShapes:tm[ee[n.face??0]]},{hair:n.hairKey!==void 0?Q(t.hair,n.hairKey):Q(t.hair,`${n.sex}_${s.hairStyle}`)??Q(t.hair,s.hairStyle)??(s.hairStyle==="shaved"?null:Q(t.hair,s.female?"long_wavy":"short_swept")),beard:s.female?null:Q(t.beard,s.facialHair)}),se&&V(0,{})}return{root:o,rig:a,update:V,play:S,equip:O,flashRune:ie,height:s.height,head:se?.head??x,mats:m,skinned:!!se,get acting(){return me.act}}}function db(){let i=new nt,e=new Je({color:"#d7dde2",roughness:.25,metalness:.9}),t=new Je({color:"#f4f8fb",roughness:.15,metalness:1}),n=new Je({color:"#d9a632",roughness:.35,metalness:.85}),s=new Je({color:"#4a2c18",roughness:.85}),r=new Je({color:"#36c4c9",roughness:.2,emissive:"#0f5a5e",emissiveIntensity:.6}),o=(h,u,d,f=[0,0,0],p=[1,1,1])=>{let y=new $e(h,u);return y.position.set(...d),y.rotation.set(...f),y.scale.set(...p),y.castShadow=!0,i.add(y),y},a=new oi;a.moveTo(-.032,0),a.lineTo(.032,0),a.lineTo(.026,.72),a.lineTo(0,.82),a.lineTo(-.026,.72),a.closePath();let c=new ja(a,{depth:.012,bevelEnabled:!0,bevelThickness:.006,bevelSize:.006,bevelSegments:1});c.translate(0,0,-.006),o(c,e,[0,0,.12],[Math.PI/2,0,0]),o(new je(.008,.6,.02),t,[0,0,.48],[Math.PI/2,0,0]),o(new je(.22,.035,.04),n,[0,0,.11]);for(let h of[-1,1])o(new We(.025,8,6),n,[h*.115,0,.11]);o(new at(.02,.022,.18,8),s,[0,0,.01],[Math.PI/2,0,0]),o(new We(.032,10,8),n,[0,0,-.095]),o(new We(.018,8,6),r,[0,0,-.12]),i.rotation.x=0;let l=new nt;return l.add(i),i.rotation.x=Math.PI/2-.15,l}var tn,lb,sm=Rt(()=>{ci();im();tn={skins:["#f6d3b8","#efc29f","#e8b190","#dca07a","#c98a62","#b97a52","#a56842","#8e5634","#7a4628","#64381f","#4e2c18","#3c2214","#8c8f9a"],eyes:["#3a5a7a","#4f8fc0","#3c7a5a","#6a9a4a","#8a6a3a","#5a3a22","#2a1a10","#7a7f88","#a08a3a","#6a4a8a"],hairColors:["#1a1210","#3b2416","#5a3820","#7a4a26","#a8401e","#c46a2a","#d9a65a","#e8d098","#9a9a96","#e8e8e2","#4a2a3a","#2a3a4a"],hair:{male:[["short","Short"],["crop","Swept crop"],["shaved","Shaved"],["tied","Tied back"],["long","Long and loose"],["topknot","Warrior topknot"]],female:[["braid","Long braid"],["ponytail","High ponytail"],["bob","Short bob"],["long","Long and loose"],["twin","Twin braids"],["bun","Bun"]]},facialHair:[["none","None"],["stubble","Stubble"],["short","Short beard"],["full","Full beard"],["moustache","Moustache"],["goatee","Goatee"]],faces:{male:[["Stern",{jaw:.7,chin:.6,nose:.5,brow:.7,eye:.4}],["Noble",{jaw:.5,chin:.7,nose:.6,brow:.4,eye:.5}],["Rugged",{jaw:.95,chin:.5,nose:.75,brow:.85,eye:.35}],["Young",{jaw:.35,chin:.4,nose:.35,brow:.3,eye:.65}],["Weathered",{jaw:.6,chin:.45,nose:.85,brow:.6,eye:.4}],["Sharp",{jaw:.45,chin:.85,nose:.55,brow:.55,eye:.5}]],female:[["Gentle",{jaw:.25,chin:.4,nose:.3,brow:.3,eye:.7}],["Fierce",{jaw:.4,chin:.6,nose:.4,brow:.75,eye:.55}],["Regal",{jaw:.35,chin:.7,nose:.45,brow:.5,eye:.6}],["Youthful",{jaw:.15,chin:.3,nose:.25,brow:.25,eye:.85}],["Strong",{jaw:.6,chin:.55,nose:.5,brow:.6,eye:.5}],["Sly",{jaw:.3,chin:.8,nose:.4,brow:.65,eye:.6}]]},sliders:[["height","Height"],["build","Muscle"],["weight","Weight"],["shoulders","Shoulders"],["chest","Chest"],["hips","Hips"],["legs","Leg length"]]};lb={sex:"male",height:.7,sliders:{build:.6,weight:.7,shoulders:.7,chest:.6,hips:.4,legs:.5},face:4,hair:0,hairColor:8,facialHair:3,skin:5,eyes:5,outfit:"warden"}});function hi(i,e,t,n,s){let r=i.attributes.position,o=new Float32Array(r.count*3),a=new Re(e),c=new Re(t),l=new Re;for(let h=0;h<r.count;h++){let u=Bt.clamp((r.getY(h)-n)/(s-n),0,1);l.copy(c).lerp(a,u);let d=1+(Math.random()-.5)*.08;o.set([l.r*d,l.g*d,l.b*d],h*3)}return i.setAttribute("color",new yt(o,3)),i}function Us(i,e=.05){let t=i.attributes.position,n=new P;for(let s=0;s<t.count;s++){n.fromBufferAttribute(t,s);let r=Math.sin(n.x*23+n.y*7)*Math.sin(n.z*19+n.y*11);n.multiplyScalar(1+r*e),t.setXYZ(s,n.x,n.y,n.z)}return i.computeVertexNormals(),i}function Wu(){if(ds)return ds;let i=document.createElement("canvas");i.width=i.height=256;let e=i.getContext("2d");e.fillStyle="#d8d8d8",e.fillRect(0,0,256,256);for(let t=0;t<2600;t++){let n=Math.random()*256,s=Math.random()*256,r=6+Math.random()*12,o=150+Math.random()*105;e.strokeStyle=`rgb(${o},${o},${o})`,e.globalAlpha=.5,e.lineWidth=1+Math.random()*1.5,e.beginPath(),e.moveTo(n,s),e.lineTo(n+(Math.random()-.5)*3,s+r),e.stroke()}return ds=new an(i),ds.colorSpace=ct,ds.wrapS=ds.wrapT=rn,ds.repeat.set(3,2),ds}function Ho(i,e,t,n=12){let s=[];for(let o=0;o<=8;o++){let a=o/8;s.push(new Me(Bt.lerp(e,t,a)*(1+Math.sin(a*Math.PI)*.15),-a*i))}for(let o=1;o<=3;o++){let a=o/3*Math.PI/2;s.unshift(new Me(Math.max(.001,e*Math.cos(a)),e*Math.sin(a))),s.push(new Me(Math.max(.001,t*Math.cos(a)),-i-t*Math.sin(a)))}let r=new ts(s.reverse(),n);return r.translate(0,i/2,0),r}function Xu(i=0){let e=new nt,t=new nt;e.add(t);let n=["#6d6256","#7a6a58","#5e5a54"][i%3],s="#3a322b",r=new Je({vertexColors:!0,roughness:.95,map:Wu()}),o=new Je({color:"#b9ab94",roughness:1,map:Wu()}),a=new Je({vertexColors:!0,roughness:1,map:Wu()}),c=new Je({color:"#4a3020",roughness:.8,flatShading:!0}),l=new Et({color:"#ffc23a"}),h=new Je({color:"#1a1410",roughness:.4}),u=[r,o,a,c],d=(E,w,U,F=[0,0,0],H=[0,0,0],K=[1,1,1])=>{let J=new $e(E,w);return J.position.set(...F),J.rotation.set(...H),J.scale.set(...K),J.castShadow=!0,J.receiveShadow=!0,U.add(J),J},f=(E,w,U,F)=>{let H=new nt;return H.position.set(w,U,F),E.add(H),H},p=f(t,0,.72,0);d(hi(Us(new We(.36,24,16)),n,s,-.3,.3),r,p,[0,.02,.3],[0,0,0],[.82,.95,1.05]),d(hi(Us(new We(.3,22,14)),n,s,-.3,.3),r,p,[0,.03,-.28],[0,0,0],[.75,.8,1.2]),d(new We(.22,18,12),o,p,[0,-.17,.32],[0,0,0],[.9,.7,1.1]),d(hi(Us(new We(.3,22,14),.12),"#8a7a66",s,-.3,.3),r,p,[0,.12,.55],[.4,0,0],[1,1,.8]);let y=hi(Us(new We(.12,12,8),.2),"#9bbf4a","#3f6a24",-.1,.12);for(let E=0;E<7;E++){let w=.55-E*.16,U=.33-Math.abs(E-2)*.025;d(y,a,p,[0,U,w],[0,E,0],[1.1-E*.07,.6,1.2]),E%2===0&&d(new Pt(.03,.16,6),c,p,[.04*(E%4?1:-1),U+.1,w],[-.5,0,E%4?-.3:.3])}let g=f(p,0,.15,.62),m=f(g,0,.08,.12);d(hi(Us(new We(.17,20,14)),n,s,-.15,.15),r,m,[0,0,0],[0,0,0],[.95,.9,1.05]);let _=f(m,0,-.04,.14);d(hi(Ho(.2,.095,.05,16),"#7a6a58","#4a3e34",-.12,.12),r,_,[0,0,.09],[Math.PI/2,0,0],[1,1,.82]),d(new We(.035,8,6),h,_,[0,.02,.21]);let b=f(_,0,-.05,-.02);d(Ho(.17,.065,.04,12),o,b,[0,0,.1],[Math.PI/2,0,0],[1,1,.6]);for(let E of[-1,1])d(new Pt(.07,.18,10),r,m,[E*.09,.15,-.02],[-.25,0,E*-.25]),d(new We(.025,12,8),l,m,[E*.075,.04,.13],[0,0,0],[1,.7,.6]),d(new Pt(.012,.05,4),new Je({color:"#f0e8d8"}),b,[E*.035,.03,.17],[0,0,0]);let v=[];for(let[E,w,U]of[[1,.42,!0],[-1,.42,!0],[1,-.38,!1],[-1,-.38,!1]]){let F=f(p,E*.17,-.08,w);d(hi(Ho(.34,.085,.05),n,s,-.19,.19),r,F,[0,-.19,U?0:-.04],[U?0:.25,0,0]),U||d(hi(Us(new We(.15,16,12),.04),n,s,-.15,.15),r,F,[0,-.04,-.02],[0,0,0],[.7,1.05,1.15]);let H=f(F,0,-.37,U?0:-.09);d(hi(Ho(.27,.045,.034,10),s,"#2a241f",-.15,.15),r,H,[0,-.15,0],[U?0:-.25,0,0]),d(new We(.05,12,8),r,H,[0,-.31,.03],[0,0,0],[1,.6,1.4]),v.push({upper:F,lower:H,front:U,sx:E})}let N=f(p,0,.12,-.62);d(hi(Us(Ho(.5,.085,.035,14).rotateX(Math.PI),.12),n,"#2a241f",-.27,.27),r,N,[0,-.25,0],[Math.PI,0,0]),e.scale.setScalar(1.05);let C={gait:0,t:0,flash:0,dead:0,breathe:Math.random()*6},L=E=>E*E*(3-2*E);function D(E,w){C.t+=E,t.position.set(0,0,0),t.rotation.set(0,0,0),p.rotation.set(0,0,0),p.position.y=.72,g.rotation.set(0,0,0),m.rotation.set(0,0,0),b.rotation.set(0,0,0),N.rotation.set(.6,0,0);for(let F of v)F.upper.rotation.set(0,0,0),F.lower.rotation.set(0,0,0);if(w.dead){C.dead=Math.min(1,C.dead+E/.5);let F=L(C.dead);t.rotation.z=F*Math.PI/2,t.position.y=F*.2,t.position.x=-F*.25;for(let H of v)H.upper.rotation.x=(H.front?-.4:.4)*F;N.rotation.x=1.2;return}if(C.dead=0,w.moving){C.gait+=E*(w.fast?13:6);let F=C.gait,H=w.fast?.75:.4;v.forEach((K,J)=>{let j=w.fast?(K.front?0:Math.PI*.9)+(K.sx>0?.25:0):J===0||J===3?0:Math.PI,ae=Math.sin(F+j);K.upper.rotation.x=-ae*H,K.lower.rotation.x=(K.front?1:-1)*Math.max(0,Math.cos(F+j))*H*.9}),p.position.y=.72+Math.abs(Math.sin(F))*(w.fast?.09:.03),p.rotation.x=w.fast?Math.sin(F)*.08:0,g.rotation.x=w.fast?.25:.1,N.rotation.x=w.fast?1.1:.7,N.rotation.y=Math.sin(F*.5)*.25}else C.breathe+=E*2.2,p.scale.y=1+Math.sin(C.breathe)*.015,N.rotation.y=Math.sin(C.t*1.3)*.2,m.rotation.y=Math.sin(C.t*.4)*.3;if(w.combat&&!w.moving){g.rotation.x=.35,b.rotation.x=.25+Math.sin(C.t*20)*.04,N.rotation.x=1.3;for(let F of v)F.front||(F.upper.rotation.x=.2,F.lower.rotation.x=-.25);p.position.y=.66}let U=w.cast;if(U){let F=U.progress;if(U.abilityId==="wolf_bite")U.phase==="windup"?(g.rotation.x=-.2*F,m.rotation.x=-.25*F,b.rotation.x=.6*F,p.position.z=-.1*F):(g.rotation.x=.45,m.rotation.x=.1,b.rotation.x=.05,p.position.z=.2);else if(U.abilityId==="wolf_lunge")if(U.phase==="windup"){p.position.y=.72-.28*L(F),p.rotation.x=.15*F,g.rotation.x=.4*F,b.rotation.x=.4*F;for(let H of v)H.upper.rotation.x=(H.front?-.5:.7)*F,H.lower.rotation.x=(H.front?.9:-1.2)*F;t.position.x=Math.sin(C.t*60)*.015*F}else p.rotation.x=-.3,b.rotation.x=.7}if(w.stunned&&(p.rotation.z=Math.sin(C.t*8)*.1,m.rotation.z=.4),C.flash>0){C.flash-=E;let F=Math.max(0,C.flash/.08);for(let H of u)H.emissive?.setRGB(F*.5,F*.45,F*.4)}}for(let E of u)E.emissive=new Re(0,0,0);return{root:e,update:D,flash:()=>{C.flash=.08},height:1.4}}var ds,rm=Rt(()=>{ci();ds=null});function Ns(i,e,t=1){let n=document.createElement("canvas");n.width=n.height=i,e(n.getContext("2d"),i);let s=new an(n);return s.colorSpace=ct,s.anisotropy=8,s.wrapS=s.wrapT=rn,s.repeat.set(t,t),s}function fb(i,e){let t=ei(5);i.clearRect(0,0,e,e);for(let n=0;n<60;n++){let s=e/2+(t()-.5)*e*.35,r=t()*e,o=e*(.12+t()*.1),a=i.createRadialGradient(s,r,0,s,r,o);a.addColorStop(0,"rgba(160,126,84,0.75)"),a.addColorStop(.7,"rgba(150,118,78,0.4)"),a.addColorStop(1,"rgba(150,118,78,0)"),i.fillStyle=a,i.beginPath(),i.arc(s,r,o,0,Math.PI*2),i.fill()}i.globalCompositeOperation="source-atop";for(let n=0;n<1400;n++)i.fillStyle=t()<.5?"rgba(96,74,48,0.35)":"rgba(205,178,130,0.35)",i.beginPath(),i.ellipse(t()*e,t()*e,1.5+t()*4,1+t()*2.5,t()*3,0,Math.PI*2),i.fill();i.strokeStyle="rgba(90,66,40,0.3)",i.lineWidth=5;for(let n of[-.12,.12])i.beginPath(),i.moveTo(e*(.5+n),0),i.lineTo(e*(.5+n),e),i.stroke()}function pb(i,e){i.fillStyle="#e9dcc0",i.fillRect(0,0,e,e);let t=ei(9);for(let s=0;s<300;s++)i.fillStyle=t()<.5?"rgba(200,180,140,0.25)":"rgba(255,250,235,0.3)",i.beginPath(),i.arc(t()*e,t()*e,4+t()*14,0,Math.PI*2),i.fill();let n=i.createLinearGradient(0,e*.7,0,e);n.addColorStop(0,"rgba(120,100,70,0)"),n.addColorStop(1,"rgba(120,100,70,0.45)"),i.fillStyle=n,i.fillRect(0,0,e,e)}function mb(i,e){i.fillStyle="#c49a4e",i.fillRect(0,0,e,e);let t=ei(3);for(let n=0;n<2600;n++){let s=t()*e,r=t()*e;i.strokeStyle=t()<.5?"rgba(120,82,36,0.45)":"rgba(240,206,130,0.45)",i.lineWidth=1+t()*2,i.beginPath(),i.moveTo(s,r),i.lineTo(s+(t()-.5)*3,r+8+t()*14),i.stroke()}for(let n=0;n<e;n+=e/6)i.fillStyle="rgba(90,60,24,0.35)",i.fillRect(0,n,e,4)}function gb(i,e){i.fillStyle="#5a2a1a",i.fillRect(0,0,e,e);let t=ei(4),n=10,s=8;for(let r=0;r<n;r++)for(let o=0;o<s;o++){let a=e/s,c=e/n,l=r%2*a/2,h=.85+t()*.3;i.fillStyle=`rgb(${168*h},${82*h},${52*h})`,i.beginPath(),i.roundRect(o*a+l+1,r*c+1,a-2,c-2,4),i.fill(),i.fillStyle="rgba(255,255,255,0.12)",i.fillRect(o*a+l+2,r*c+2,a-4,3)}}function yb(i,e){let t=ei(8);for(let n=0;n<8;n++){let s=110+t()*40;i.fillStyle=`rgb(${s},${s*.72},${s*.45})`,i.fillRect(0,n*e/8,e,e/8-2),i.fillStyle="rgba(40,24,12,0.8)",i.fillRect(0,(n+1)*e/8-2,e,2)}for(let n=0;n<300;n++){i.strokeStyle="rgba(60,36,20,0.25)",i.beginPath();let s=t()*e;i.moveTo(t()*e,s),i.lineTo(t()*e,s+(t()-.5)*3),i.stroke()}}function om(i,e,t){let n=ei(21),s="#a9cfe0";i.background=new Re(s),i.fog=new Rs("#b8d2d6",40,110);let r=new rs("#d6ecff","#6b5030",1.35);i.add(r);let o=new Jn("#ffe2b0",2.7);o.castShadow=!0,o.shadow.mapSize.set(2048,2048),Object.assign(o.shadow.camera,{left:-24,right:24,top:24,bottom:-24,near:1,far:80}),o.shadow.bias=-5e-4,o.shadow.normalBias=.02,i.add(o),i.add(o.target);let a=(T,V,k,O,ie,{rx:se=0,ry:he=0,rz:Q=0,s:ee=null,shadow:pe=!0,recv:xe=!0}={})=>{let be=new $e(T,V);return be.position.set(k,O,ie),be.rotation.set(se,he,Q),ee&&(Array.isArray(ee)?be.scale.set(...ee):be.scale.setScalar(ee)),be.castShadow=pe,be.receiveShadow=xe,i.add(be),be},c=new an(zp());c.colorSpace=ct,c.anisotropy=8,c.wrapS=c.wrapT=rn,c.repeat.set(60,60);let l=a(new qt(260,260),new ht({map:c}),0,0,-10,{rx:-Math.PI/2,shadow:!1}),h=Ns(512,fb),u=new ht({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1});for(let T=30;T>-40;T-=7){let V=Math.sin(T*.15)*1.2;a(new qt(7.5,9),u,V,.012,T,{rx:-Math.PI/2,rz:Math.sin(T)*.08,shadow:!1}).renderOrder=1}for(let[T,V,k]of[[0,17,18],[-2,22,12],[26,-34,20],[-1,-30,12]]){let O=a(new ri(k/2,32),u,T,.011,V,{rx:-Math.PI/2,shadow:!1});O.renderOrder=1}let d=e.river,f=new mn({vertexShader:xb,fragmentShader:_b,uniforms:{time:{value:0}}});a(new qt(240,d.halfWidth*2+.6,120,4),f,0,.025,d.y,{rx:-Math.PI/2,shadow:!1});let p=new ht({vertexColors:!0,flatShading:!0}),y=[];for(let T=-110;T<110;T+=1.6)for(let V of[-1,1]){let k=en(new Zn(.5+n()*.5,0),"#b8b09a","#5f5a4e",-.6,.6,.18,n);k.scale(1.2,.45,.9),k.rotateY(n()*6),k.translate(T+n()*.8,.02,d.y+V*(d.halfWidth+.15+n()*.5)),Math.abs(T)>d.bridgeHalfWidth+1.2&&y.push(k)}a(li(y),p,0,0,0,{shadow:!1});let g=[];for(let T=0;T<260;T++){let V=(n()-.5)*180;if(Math.abs(V)<4)continue;let k=d.y+(n()<.5?-1:1)*(d.halfWidth+.6+n()*1.2),O=en(new Pt(.04,.9+n()*.6,3),"#d0c070","#557a30",-.7,.7,.2,n);O.translate(V,.5,k),O.rotateZ(0),g.push(O)}a(li(g),new ht({vertexColors:!0}),0,0,0,{shadow:!1});let m=Ns(256,yb),_=new ht({map:m}),b=new ht({color:"#5a3c22"}),v=d.bridgeHalfWidth*2+.6,N=d.halfWidth*2+3,C=new nt;C.position.set(0,0,d.y),i.add(C);let L=new $e(new je(v,.22,N),_);L.position.y=.2,L.castShadow=L.receiveShadow=!0,C.add(L);for(let T of[-1,1]){for(let k=-1;k<=1;k++){let O=new $e(new at(.12,.14,1.3,6),b);O.position.set(T*(v/2-.1),.6,k*(N/2-.3)),O.castShadow=!0,C.add(O)}let V=new $e(new je(.12,.12,N),b);V.position.set(T*(v/2-.1),1.1,0),V.castShadow=!0,C.add(V);for(let k=-2;k<=2;k++){let O=new $e(new at(.16,.16,1.2,6),b);O.position.set(T*(v/2-.3),-.4,k*1.1),C.add(O)}}let D=new ht({map:Ns(256,pb)}),E=new ht({color:"#4e3420"}),w=new ht({vertexColors:!0,flatShading:!0}),U=new ht({map:Ns(256,mb),side:bt}),F=new ht({map:Ns(256,gb,2),side:bt}),H=new Et({color:"#ffd27a"}),K=new ht({color:"#6a4426"}),J=[];for(let T of t.houses){let V=new nt;V.position.set(T.x,0,T.y),V.rotation.y=T.rot,i.add(V);let k=new Map,O=xe=>(k.has(xe)||k.set(xe,xe.clone()),k.get(xe));J.push({h:T,g:V,own:k,fade:1});let ie=(xe,be,ue,Te,Be,ot=0,X=0,De=0)=>{let ce=O(be),_e=new $e(xe,ce);return _e.position.set(ue,Te,Be),_e.rotation.set(X,ot,De),_e.castShadow=!0,_e.receiveShadow=!0,V.add(_e),_e};ie(en(new je(T.w+.3,.6,T.d+.3),"#a8a090","#6a6458",-.3,.3,.1,n),w,0,.3,0),ie(new je(T.w,T.h,T.d),D,0,.6+T.h/2,0);for(let xe of[-1,1])for(let be of[-1,1])ie(new je(.22,T.h,.22),E,xe*(T.w/2),.6+T.h/2,be*(T.d/2));for(let xe of[-1,1]){ie(new je(T.w+.1,.2,.22),E,0,.6+T.h*.5,xe*(T.d/2+.01)),ie(new je(T.w+.1,.22,.24),E,0,.6+T.h,xe*(T.d/2+.01));for(let be of[-1,1])ie(new je(.16,T.h*.55,.2),E,be*T.w*.28,.6+T.h*.75,xe*(T.d/2+.02),0,0,be*.6)}ie(new je(1.1,1.9,.12),K,-T.w*.15,.6+.95,T.d/2+.06);for(let xe of[.25,-.38])ie(new je(.8,.7,.08),H,xe*T.w,.6+T.h*.72,T.d/2+.05),ie(new je(.95,.12,.2),E,xe*T.w,.6+T.h*.72-.42,T.d/2+.1);let se=T.d*.55,he=Math.hypot(T.d/2+.6,se),Q=Math.atan2(se,T.d/2+.6),ee=T.roof==="thatch"?U:F;for(let xe of[-1,1])ie(new je(T.w+1,.28,he),ee,0,.6+T.h+se/2,xe*(T.d/4+.3),0,xe*Q);ie(new at(.22,.22,T.w+1.1,8),T.roof==="thatch"?E:F,0,.6+T.h+se+.05,0,0,0,Math.PI/2);let pe=new oi;pe.moveTo(-T.d/2,0),pe.lineTo(T.d/2,0),pe.lineTo(0,se),pe.closePath();for(let xe of[-1,1])ie(new Lr(pe),D,xe*(T.w/2+.01),.6+T.h,0,xe*Math.PI/2);ie(en(new je(.7,2.2,.7),"#b0a896","#6e685c",-1,1,.1,n),w,T.w*.3,.6+T.h+se*.6,-T.d*.15)}let j=[],ae=[],W=null,x=null;for(let T of t.props){let V=new nt;V.position.set(T.x,0,T.y),V.rotation.y=T.rot??0,i.add(V);let k=(O,ie,se,he,Q,ee=0,pe=0,xe=0)=>{let be=new $e(O,ie);return be.position.set(se,he,Q),be.rotation.set(ee,pe,xe),be.castShadow=!0,be.receiveShadow=!0,V.add(be),be};switch(T.type){case"well":k(en(new at(.95,1.05,.9,12,1,!0),"#b8b09a","#6a6458",-.45,.45,.15,n),new ht({vertexColors:!0,flatShading:!0,side:bt}),0,.45,0),k(new ri(.85,16),new Et({color:"#1d4a55"}),0,.6,0,-Math.PI/2);for(let O of[-1,1])k(new je(.15,2,.15),b,O*.9,1.4,0);k(new Pt(1.4,.9,4),F,0,2.7,0,0,Math.PI/4),k(new at(.06,.06,1.8),b,0,2,0,0,0,Math.PI/2),k(new at(.18,.15,.3,8),_,.2,1.3,0);break;case"stall":{k(new je(2.6,.9,1.1),_,0,.45,0);for(let ie of[-1,1])for(let se of[-1,1])k(new je(.1,2.2,.1),b,ie*1.25,1.1,se*.5);let O=new ht({map:Ns(64,(ie,se)=>{for(let he=0;he<8;he++)ie.fillStyle=he%2?"#e8d8b0":"#2f7f86",ie.fillRect(he*se/8,0,se/8,se)}),side:bt});k(new je(2.9,.06,1.5),O,0,2.25,.15,.25);for(let ie=0;ie<5;ie++)k(new We(.13,8,6),new ht({color:["#c43a2a","#e0a030","#7aa040"][ie%3]}),-.9+ie*.45,1,.1);break}case"cart":k(new je(1.6,.5,2.4),_,0,.85,0);for(let O of[-1,1])k(new at(.55,.55,.12,12),b,O*.9,.55,.3,0,0,Math.PI/2);k(new je(.1,.1,2),b,.3,.6,2,.3),k(new We(.5,8,6),new ht({color:"#d9b860",flatShading:!0}),0,1.25,-.3,0,0,0).scale.set(1.3,.6,1.8);break;case"hay":k(en(new at(T.r,T.r,1.1,14),"#e8c870","#a07a30",-.55,.55,.1,n),new ht({vertexColors:!0}),0,.55,0,0,0,Math.PI/2);break;case"barrels":for(let[O,ie]of[[0,0],[.7,.3],[.2,.75]])k(new at(.38,.38,.95,12),_,O,.48,ie),k(new An(.385,.03,4,16),b,O,.75,ie,Math.PI/2),k(new An(.385,.03,4,16),b,O,.2,ie,Math.PI/2);break;case"crates":k(new je(.9,.9,.9),_,0,.45,0),k(new je(.7,.7,.7),_,.85,.35,.2,0,.4),k(new je(.6,.6,.6),_,.1,1.2,.05,0,.3);break;case"campfire":{for(let O=0;O<7;O++){let ie=O/7*Math.PI*2;k(new Zn(.17,0),new ht({color:"#77706a",flatShading:!0}),Math.cos(ie)*.5,.1,Math.sin(ie)*.5)}for(let O=0;O<3;O++)k(new at(.06,.06,.8),b,0,.12,0,Math.PI/2,O,0);x=k(new Pt(.28,.75,6),new Et({color:"#ffb347"}),0,.42,0),x.castShadow=!1,W=new Kn("#ffb050",3,8,2),W.position.set(0,.9,0),V.add(W);break}case"banner":{k(new at(.06,.07,3.6),b,0,1.8,0),k(new We(.1,8,6),new ht({color:"#d9a632"}),0,3.65,0);let O=new qt(.75,1.4,4,6);O.translate(.42,-.7,0);let ie=k(O,new ht({map:Ns(128,(se,he)=>{se.fillStyle="#2f7f86",se.fillRect(0,0,he,he),se.fillStyle="#d9a632",se.fillRect(0,0,he,he*.08),se.beginPath(),se.moveTo(he*.5,he*.25),se.lineTo(he*.72,he*.5),se.lineTo(he*.5,he*.8),se.lineTo(he*.28,he*.5),se.closePath(),se.fill(),se.fillStyle="#2f7f86",se.beginPath(),se.arc(he*.5,he*.52,he*.09,0,Math.PI*2),se.fill()}),side:bt}),0,3.4,0);ae.push({mesh:ie,base:O.attributes.position.array.slice()});break}case"signpost":k(new at(.07,.08,2.2),b,0,1.1,0),k(new je(1.3,.3,.06),_,.45,1.85,0,0,0,.08),k(new je(1.1,.28,.06),_,-.4,1.45,0,0,.4,-.06);break;case"denrocks":for(let O=0;O<7;O++){let ie=O/7*Math.PI*1.5+2.2,se=2.2+n()*.8,he=k(en(new Zn(.8+n()*.9,0),"#b8b0a0","#56524a",-1,1,.18,n),w,Math.cos(ie)*se,.3,Math.sin(ie)*se,n(),n(),n());he.scale.y=.7}for(let O=0;O<6;O++)k(new at(.03,.03,.45),new ht({color:"#efe6d2"}),(n()-.5)*2.4,.05,(n()-.5)*2.4,Math.PI/2,n()*3,0);break}T.type==="well"||T.type}let M=new ht({color:"#e8e4dc",transparent:!0,opacity:.5,depthWrite:!1});for(let T of t.houses){let V=new P(T.w*.3,.6+T.h+T.d*.55*.6+1.1,-T.d*.15).applyAxisAngle(new P(0,1,0),T.rot).add(new P(T.x,0,T.y));for(let k=0;k<4;k++){let O=new $e(new ai(.35,1),M.clone());i.add(O),j.push({m:O,base:V,off:k/4})}}let B=[];for(let T of t.fences){let V=Math.hypot(T.x2-T.x1,T.y2-T.y1),k=Math.atan2(T.y2-T.y1,T.x2-T.x1),O=Math.ceil(V/1.6);for(let ie=0;ie<=O;ie++){let se=ie/O,he=new je(.14,1.1,.14);he.translate(T.x1+(T.x2-T.x1)*se,.55,T.y1+(T.y2-T.y1)*se),B.push(he)}for(let ie of[.45,.85]){let se=new je(V,.1,.07);se.rotateY(-k),se.translate((T.x1+T.x2)/2,ie,(T.y1+T.y2)/2),B.push(se)}}B.length&&a(li(B),b,0,0,0);let te=[];for(let T=-29;T<-20;T+=1.2)for(let V=7;V<13.5;V+=.9){let k=en(new ai(.32,0),"#9cc052","#4c7a2a",-.3,.3,.2,n);k.scale(1,.7,1),k.translate(T+n()*.2,.2,V),te.push(k)}a(li(te),new ht({vertexColors:!0,flatShading:!0}),0,0,0);let we=[],Y=[],ne=[],ge=[];for(let T of t.trees){let V=ei(T.seed+1),k=T.s;if(T.kind==="oak"){let O=en(new at(.32,.55,3.6,7),"#7a5a3a","#3e2a1a",-1.8,1.8,.1,V);O.scale(k,k,k),O.translate(T.x,1.8*k,T.y),we.push(O);for(let ie=0;ie<4;ie++){let se=en(new ai(1.8-ie*.3,1),["#b4c860","#a8c25a","#c0c862"][T.seed%3],"#3f6a2a",-1.8,1.8,.15,V),he=se.attributes.position;for(let Q=0;Q<he.count;Q++){let ee=1+(V()-.5)*.22;he.setXYZ(Q,he.getX(Q)*ee,he.getY(Q)*ee,he.getZ(Q)*ee)}se.computeVertexNormals(),se.scale(k,k*.85,k),se.translate(T.x+(V()-.5)*1.4*k,(3.6+ie*1)*k,T.y+(V()-.5)*1.4*k),Y.push(se)}}else{let O=en(new at(.18,.3,2,6),"#6a4a2e","#3a2616",-1,1,.1,V);O.scale(k,k,k),O.translate(T.x,1*k,T.y),we.push(O);for(let ie=0;ie<4;ie++){let se=en(new Pt(1.7-ie*.35,2,8),"#5f8a48","#24452a",-1,1,.12,V);se.scale(k,k,k),se.translate(T.x,(2.2+ie*1.15)*k,T.y),ne.push(se)}}}for(let T of t.rocks){let V=ei(T.seed+3),k=en(new Zn(T.r,1),"#cfc6b0","#5d5a52",-T.r,T.r,.15,V),O=k.attributes.position;for(let ie=0;ie<O.count;ie++){let se=1+(V()-.5)*.25;O.setXYZ(ie,O.getX(ie)*se,O.getY(ie)*se*.7,O.getZ(ie)*se)}if(k.computeVertexNormals(),k.rotateY(V()*6),k.translate(T.x,T.r*.25,T.y),ge.push(k),V()<.6){let ie=en(new We(T.r*.7,8,4,0,Math.PI*2,0,Math.PI*.35),"#9bb84a","#5d7f35",0,T.r,.2,V);ie.translate(T.x,T.r*.25+T.r*.12,T.y),ge.push(ie)}}let de=(T=!0)=>new ht({vertexColors:T,flatShading:!0});we.length&&a(li(we),de(),0,0,0),Y.length&&a(li(Y),de(),0,0,0),ne.length&&a(li(ne),de(),0,0,0),ge.length&&a(li(ge.map(T=>T.index?T.toNonIndexed():T)),de(),0,0,0);let Ie=en(new Pt(.07,.38,3),"#c4d97a","#5d7f35",-.19,.19,.2,n);Ie.translate(0,.19,0);let Ue=5200,z=new es(Ie,new ht({vertexColors:!0}),Ue),le=new es(new ai(.07,0),new ht({color:"#ffffff"}),700),G=new Xe,$=new Ct,I=new jt,Ee=(T,V)=>Math.abs(V-d.y)<d.halfWidth+.4||Math.abs(T-Math.sin(V*.15)*1.2)<3&&V>-40&&V<31||t.houses.some(k=>Math.abs(T-k.x)<k.w/2+.3&&Math.abs(V-k.y)<k.d/2+.3)||Math.hypot(T,V-17)<8,fe=0;for(;fe<Ue;){let T=(n()-.5)*110,V=-55+n()*95;if(Ee(T,V))continue;I.set((n()-.5)*.5,n()*6,(n()-.5)*.5),$.setFromEuler(I);let k=.7+n()*.9;G.compose(new P(T,0,V),$,new P(k,k,k)),z.setMatrixAt(fe++,G)}let ve=new Re;for(let T=0;T<700;T++){let V,k;do V=(n()-.5)*100,k=-50+n()*90;while(Ee(V,k));G.compose(new P(V,.18,k),$.identity(),new P(1,1,1)),le.setMatrixAt(T,G),le.setColorAt(T,ve.set(["#f3e7a1","#e9b7d0","#ffffff","#b9c8ff","#ff9a7a"][T%5]))}i.add(z),i.add(le);let ye=new ht({vertexColors:!0,flatShading:!0}),me=[],Ae=[];for(let T=-120;T<=120;T+=14)Ae.push([T,-78-Math.abs(Math.sin(T))*14,1]);for(let T=-70;T<=40;T+=15)Ae.push([-78-Math.abs(Math.sin(T))*10,T,.85]),Ae.push([78+Math.abs(Math.cos(T))*10,T,.85]);for(let[T,V,k]of Ae){let O=ei(Math.abs(Math.round(T*7+V*13))+5),ie=(26+O()*30)*k,se=18+O()*10,he=new Pt(se,ie,9,5),Q=he.attributes.position;for(let xe=0;xe<Q.count;xe++){let be=Q.getY(xe),ue=1+(O()-.5)*.35*(be<ie/2-.1?1:0);Q.setXYZ(xe,Q.getX(xe)*ue,be+(O()-.5)*2,Q.getZ(xe)*ue)}he.computeVertexNormals();let ee=new Float32Array(Q.count*3),pe=new Re;for(let xe=0;xe<Q.count;xe++){let be=(Q.getY(xe)+ie/2)/ie;be>.68+O()*.08?pe.set("#f2f4f6"):pe.set("#7d8a8c").lerp(new Re("#5a5e50"),1-be),ee.set([pe.r,pe.g,pe.b],xe*3)}he.setAttribute("color",new yt(ee,3)),he.translate(T,ie/2-3,V),me.push(he)}a(li(me.map(T=>T.index?T.toNonIndexed():T)),ye,0,0,0,{shadow:!1});let R=a(new qt(4,18,1,8),f,-70,8,d.y-1,{ry:Math.PI/2,shadow:!1}),S=[];for(let T=0;T<3;T++){let V=new $e(new Pt(.15,.6,3),new Et({color:"#1a1a1a"}));V.rotation.x=Math.PI/2,i.add(V),S.push({b:V,a:T*2,rad:8+T*3,h:12+T})}return{sun:o,water:f,tick(T,V,k){for(let O of J){let{h:ie}=O,he=k&&Math.abs(k.x-ie.x)<ie.w/2+1.2&&k.y<ie.y+ie.d/2&&k.y>ie.y-ie.d/2-7?.28:1;if(!(Math.abs(O.fade-he)<.01)){O.fade+=(he-O.fade)*Math.min(1,V*6),Math.abs(O.fade-he)<.01&&(O.fade=he);for(let Q of O.own.values()){let ee=O.fade<1;Q.transparent!==ee&&(Q.transparent=ee,Q.depthWrite=!ee,Q.needsUpdate=!0),Q.opacity=O.fade}O.g.traverse(Q=>{Q.isMesh&&(Q.castShadow=O.fade>=1)})}}f.uniforms.time.value=T,x&&(x.scale.y=1+Math.sin(T*13)*.15,W.intensity=2.6+Math.sin(T*17)*.4);for(let O of j){let ie=(T*.25+O.off)%1;O.m.position.set(O.base.x+ie*1.2,O.base.y+ie*3.5,O.base.z-ie*.6),O.m.scale.setScalar(.5+ie*1.6),O.m.material.opacity=.45*(1-ie)}for(let O of ae){let ie=O.mesh.geometry.attributes.position;for(let se=0;se<ie.count;se++){let he=O.base[se*3];ie.setZ(se,Math.sin(T*3+he*4)*.08*he)}ie.needsUpdate=!0}for(let O of S)O.a+=V*.25,O.b.position.set(Math.cos(O.a)*O.rad,O.h,-20+Math.sin(O.a)*O.rad),O.b.rotation.z=-O.a}}}var xb,_b,am=Rt(()=>{ci();ru();Hu();xb="varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",_b=`
uniform float time; varying vec2 vUv; varying vec3 vW;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
void main(){
  vec2 p = vW.xz * 0.6; p.x -= time * 0.9;
  float w = n(p) * 0.6 + n(p * 2.3 + vec2(time * 0.3, 0.0)) * 0.4;
  float edge = abs(vUv.y - 0.5) * 2.0;
  vec3 deep = vec3(0.10, 0.36, 0.45), shallow = vec3(0.27, 0.62, 0.63);
  vec3 col = mix(deep, shallow, smoothstep(0.35, 1.0, edge) * 0.8 + w * 0.25);
  float streak = smoothstep(0.72, 0.8, n(vec2(vW.x * 0.25 - time * 1.4, vW.z * 2.2)));
  float foam = smoothstep(0.82, 0.97, edge + w * 0.12);
  col += vec3(0.9, 0.95, 0.9) * (streak * 0.22 + foam * 0.65);
  gl_FragColor = vec4(col, 1.0);
}`});var Yb={};function vm(){let i=innerWidth,e=innerHeight;Bi.setSize(i,e,!1),hn.aspect=i/e,hn.fov=i<e?52:36,hn.updateProjectionMatrix()}function Mb(i){if(!Ni[i])return tn.hair[i];let e=s=>qu[s]??(s.startsWith("female_")?"female":s.startsWith("male_")?"male":null),t=Object.keys(Ni.hair).filter(s=>!e(s)||e(s)===i).sort((s,r)=>(qu[r]===i?1:0)-(qu[s]===i?1:0)),n=s=>s.replace(/^(male|female)_/,"").replace(/_/g," ").replace(/^./,r=>r.toUpperCase());return[...t.map(s=>[s,n(s)]),...i==="male"?[["none","Shaved"]]:[]]}async function bb(){let i=[];try{let e=await fetch("bodies.json");e.ok&&(i=await e.json())}catch{}await Promise.all(i.map(async e=>{try{let t=await Mm(await Gu(()=>{},`${e}.txt`,4e6));t.scene.animations=t.animations,e==="char_base_male"?Ni.male=t.scene:e==="char_base_female"?Ni.female=t.scene:e.startsWith("hair_")?Ni.hair[e.slice(5)]=t.scene:e.startsWith("beard_")&&(Ni.beard[e.slice(6)]=t.scene)}catch(t){console.warn("body file",e,t)}}))}function wb(){try{let i=JSON.parse(localStorage.getItem(_m));return i&&i.sex?i:null}catch{return null}}function Bs(){kn&&(ln.remove(kn.root),kn.root.traverse(i=>{i.isMesh&&i.geometry.dispose()})),kn=ko(ke,{shieldModel:ad,bodies:Ni}),ln.add(kn.root)}function ks(){let i=Se("#cc-body"),e=Se("#cc-sex");e.innerHTML="";for(let[a,c]of[["male","Male"],["female","Female"]]){let l=document.createElement("button");l.type="button",l.textContent=c,l.className=ke.sex===a?"on":"",l.onclick=()=>{if(ke.sex===a)return;let h=ke.name;ke={...Bo(a),name:h},Bs(),ks()},e.appendChild(l)}let t=Se("#cc-tabs .on")?.dataset.tab??"body";i.innerHTML="";let n=a=>{let c=document.createElement("h3");c.textContent=a,i.appendChild(c)},s=(a,c,l)=>{let h=document.createElement("label");h.className="cc-slider",h.innerHTML=`<span>${a}</span><input type="range" min="0" max="1" step="0.01">`;let u=h.querySelector("input");u.value=c(),u.oninput=()=>{l(+u.value),Tb()},i.appendChild(h)},r=(a,c,l,h)=>{n(a);let u=document.createElement("div");u.className="cc-swatches",c.forEach((d,f)=>{let p=document.createElement("button");p.type="button",p.style.background=d,p.title=`${a} ${f+1}`,p.className=l()===f?"on":"",p.onclick=()=>{h(f),Bs(),ks()},u.appendChild(p)}),i.appendChild(u)},o=(a,c,l,h)=>{n(a);let u=document.createElement("div");u.className="cc-choices";let d=c[0]?.[1]?.jaw!=null;d&&u.classList.add("cc-faces"),c.forEach((f,p)=>{let y=d?f[0]:f[1],g=document.createElement("button");g.type="button",g.className=l()===p?"on":"",d?(g.innerHTML=`<span class="fimg"></span><span>${y}</span>`,Sb(p).then(m=>{m&&(g.firstChild.style.backgroundImage=`url(${m})`)})):g.textContent=y,g.onclick=()=>{h(p),Bs(),ks()},u.appendChild(g)}),i.appendChild(u)};if(t==="body"){St.zoom="body",n("Body proportions"),s("Height",()=>ke.height,a=>{ke.height=a});for(let[a,c]of tn.sliders.slice(1))s(c,()=>ke.sliders[a],l=>{ke.sliders[a]=l});r("Skin colour",tn.skins,()=>ke.skin,a=>{ke.skin=a})}else if(t==="face"){St.zoom="face",o("Face style",tn.faces[ke.sex],()=>ke.face,c=>{ke.face=c,ke.jaw=ke.nose=ke.brow=null});let a=tn.faces[ke.sex][ke.face][1];n("Fine tune"),s("Jaw",()=>ke.jaw??a.jaw,c=>{ke.jaw=c}),s("Nose",()=>ke.nose??a.nose,c=>{ke.nose=c}),s("Brow",()=>ke.brow??a.brow,c=>{ke.brow=c}),r("Eye colour",tn.eyes,()=>ke.eyes,c=>{ke.eyes=c})}else{St.zoom="face";let a=Mb(ke.sex);o("Hairstyle",a,()=>Math.min(ke.hair??0,a.length-1),c=>{ke.hair=c,ke.hairKey=a[c][0]}),r("Hair colour",tn.hairColors,()=>ke.hairColor,c=>{ke.hairColor=c}),ke.sex==="male"&&o("Facial hair",tn.facialHair,()=>ke.facialHair,c=>{ke.facialHair=c})}Se("#cc-name").value=ke.name??""}function Sb(i){let e=JSON.stringify([ke.sex,ke.skin,ke.eyes,ke.hair,ke.hairKey,ke.hairColor,ke.facialHair,i]);return Yu.has(e)||Yu.set(e,lm=lm.then(()=>new Promise(t=>setTimeout(()=>{try{let n=ko({...ke,face:i,jaw:null,nose:null,brow:null},{bodies:Ni});n.root.updateMatrixWorld(!0);let s=n.head.getWorldPosition(new P).y+.08;t(Go(n.root,s,null,{dist:.75}))}catch(n){console.warn("face portrait",n),t(null)}},0)))),Yu.get(e)}function Tb(){clearTimeout(cm),cm=setTimeout(Bs,30)}function qr(){let i=Se("#cc-name").value.trim(),e=/^[A-Za-z][A-Za-z'-]{1,15}$/.test(i);return Se("#cc-name-err").textContent=i&&!e?"Use 2 to 16 letters (an apostrophe or hyphen is fine).":"",Se("#cc-enter").disabled=!e,ke.name=i,e}function Ab(){Pe=Cp({rules:wm,classes:{[hm]:hs},mobs:{[Qn.id]:Qn,[xn.id]:xn},seed:Math.random()*1e9|0,bounds:vt.bounds,obstacles:Os.obstacles}),Ye=Pe.spawnPlayer(hm,vt.playerStart,ke.name||"Hero"),Pe.setGear(Ye,vt.startGear),Pe.get(Ye).facing=-Math.PI/2;let i=0;for(let e of vt.mobs){let t=Pe.spawnMob(e.mob,e.pos),n=e.mob==="gnarlwood_brute"?zu():Xu(i++);Mn.add(n.root),Hn.push({id:t,def:e.mob==="gnarlwood_brute"?xn:Qn,view:n,plate:Ob(e.mob==="gnarlwood_brute"?xn:Qn)})}Xt=Pp(vt.quest),Pe.drainEvents()}function Rb(i){return Hn.find(e=>e.id===i)}function Cb(){let i=document.createElement("canvas");i.width=128,i.height=128;let e=new an(i);e.colorSpace=ct;let t=new ka(new wo({map:e,depthTest:!1,transparent:!0}));return t.scale.set(1.1,1.1,1),t.renderOrder=10,{spr:t,draw:(s,r)=>{let o=i.getContext("2d");o.clearRect(0,0,128,128),o.font="900 112px Cinzel, Georgia, serif",o.textAlign="center",o.textBaseline="middle",o.lineWidth=12,o.strokeStyle="#2a1a08",o.strokeText(s,64,70),o.fillStyle=r,o.fillText(s,64,70),e.needsUpdate=!0}}}function Ub(){let i=Se("#skillbar");i.innerHTML="",zo.forEach((e,t)=>{let n=hs.abilities.find(a=>a.id===e),s=document.createElement("div");if(!n){if(vn)return;s.className="slot empty",s.title="Empty: armour skills come later",s.innerHTML=`<div class="key">${t+1}</div>`,i.appendChild(s);return}if(s.className="slot",s.dataset.id=n.id,s.innerHTML=`${qp[n.icon]}<div class="cd"></div><div class="cdt"></div><div class="key">${t+1}</div><div class="cost">${n.cost.mana}</div><div class="lock"><svg viewBox="0 0 24 24"><path d="M7 10V7a5 5 0 0 1 10 0v3" fill="none" stroke="#e8d8b0" stroke-width="2.4"/><rect x="5" y="10" width="14" height="11" rx="2" fill="#e8d8b0"/><circle cx="12" cy="15" r="1.8" fill="#3a2a16"/></svg></div>`,vn){let a=Math.PI+t/4*(Math.PI/2),c=130;s.style.left=`${196+Math.cos(a)*c-31}px`,s.style.top=`${178+Math.sin(a)*c-31}px`,Se("#cluster").appendChild(s)}else i.appendChild(s);cd.push({a:n,el:s,cd:s.querySelector(".cd"),cdt:s.querySelector(".cdt"),wasReady:!0,wasLocked:!0});let r=null,o=!1;s.addEventListener("pointerdown",a=>{a.preventDefault(),a.stopPropagation(),o=!1,vn?r=setTimeout(()=>{o=!0,um(n)},420):Yr(n.id)}),s.addEventListener("pointerup",a=>{a.stopPropagation(),clearTimeout(r),vn&&(o?Ku():Yr(n.id))}),s.addEventListener("pointerleave",()=>{clearTimeout(r),vn?o&&Ku():Ku()}),s.addEventListener("pointerenter",()=>{vn||um(n)})})}function um(i){let e=Se("#tip"),t=Pe&&!Pe.hasGear(Pe.get(Ye),i.requires),n=vt.items[i.requires];e.innerHTML=`<h4>${i.name}${vn?"":` <small style="color:#c8b48c">(${Db[i.id]})</small>`}</h4><div class="meta">${i.cost.mana} mana \xB7 ${i.cooldown} s cooldown${i.range?` \xB7 ${i.range} m`:""}</div><div>${i.tooltip}</div>${t?`<div class="locked">Locked: needs the ${n.name}.</div>`:""}`,e.style.display="block"}function Ku(){Se("#tip").style.display="none"}function dm(i,e){let t=e.map(n=>`<div class="aura ${n.bad?"bad":""}" title="${n.name}" style="background:${n.bg}">${n.label}<span>${n.left}</span></div>`).join("");i._last!==t&&(i.innerHTML=t,i._last=t)}function Pc(i){let e=Se("#err");e.textContent=i,e.style.opacity=1,wc=1.6}function Ui(i,e,t=1.3){let n=Se("#banner");n.textContent=i,n.style.color=e||"",n.classList.add("on"),Ec=t}function ps(i,e,t=5.5){let n=e??Nb[i];if(!n||i&&mm.has(i))return;i&&mm.add(i);let s=Se("#hint");s.innerHTML=n,s.style.display="block",Sc=t}function _n(i,e,t="",n=!1){let s=document.createElement("div");s.className=`ft ${t}`,s.textContent=e,Se("#hud").appendChild(s),Tc.push({el:s,pos:i.clone().add(new P((Math.random()-.5)*.8,0,(Math.random()-.5)*.4)),t:0,life:n?1.3:1,big:n})}function gm(i){return _c.copy(i).project(hn),{x:(_c.x*.5+.5)*innerWidth,y:(-_c.y*.5+.5)*innerHeight,behind:_c.z>1}}function nd(i,e=""){let t=Se("#loot"),n=document.createElement("div");n.className=`loot ${e}`,n.innerHTML=i,t.appendChild(n),setTimeout(()=>n.remove(),4500)}function Ob(i){let e=document.createElement("div");return e.className="mplate",e.innerHTML=`<div class="pn">${i.name}${i.rank==="Elite"?" <em>Elite</em>":""}</div><div class="bar foe"><i class="v"></i></div><div class="bar cast"><i class="v"></i></div>`,Se("#plates").appendChild(e),{el:e,hp:e.querySelector(".foe i.v"),cast:e.querySelector(".cast"),castV:e.querySelector(".cast i.v")}}function Go(i,e,t,{yOff:n=0,dist:s=1.4,side:r=0}={}){if(!vc){vc=new bo({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),vc.setSize(128,128),Ju.add(new rs("#fff4dd","#3a2a1a",2.2));let f=new Jn("#ffe2b0",2);f.position.set(1,2,3),Ju.add(f)}let o=vc,a=Ju,c=i.parent,l=i.position.clone(),h=i.rotation.clone();a.add(i),i.position.set(0,0,0),i.rotation.set(0,r,0),i.updateMatrixWorld(!0);let u=new Ft(30,1,.05,50);u.position.set(0,e+n,s),u.lookAt(0,e+n-.05,0),o.render(a,u);let d=o.domElement.toDataURL();return t&&(t.style.backgroundImage=`url(${d})`),a.remove(i),c&&c.add(i),i.position.copy(l),i.rotation.copy(h),d}function Em(i){let e=Pe.get(Ye);return Hn.map(t=>Pe.get(t.id)).filter(t=>t.alive&&t.ai.state!=="evade"&&Lt(t.pos,e.pos)<i).sort((t,n)=>Lt(t.pos,e.pos)-Lt(n.pos,e.pos))}function Fb(){let i=Em(20);if(!i.length)return;let e=Pe.get(Ye),t=i.findIndex(n=>n.id===e.targetId);Pe.setTarget(Ye,i[(t+1)%i.length].id)}function ld(i){let e=Pe.get(Ye);if(!e.alive)return;let t=e.targetId?Pe.get(e.targetId):null;if(t&&t.alive&&t.ai?.state!=="evade"&&!i)return;let n=Hn.map(o=>Pe.get(o.id)).find(o=>o.alive&&o.ai.state==="combat"&&o.targetId===Ye&&Lt(o.pos,e.pos)<12),s=Em(i?10:0)[0],r=n??s;r&&(!t||!t.alive||i&&Lt(r.pos,e.pos)<Lt(t.pos,e.pos)-2||t.ai?.state==="evade")&&Pe.setTarget(Ye,r.id)}function Yr(i){if(ut.resume(),bn!=="play"||ki)return;let e=Pe.get(Ye),t=hs.abilities.find(r=>r.id===i);if(!Pe.hasGear(e,t.requires)){Pc(`Locked: you need the ${vt.items[t.requires].name}`),ut.error();return}if(ld(!0),i==="bulwark"&&e.targetId){let r=Pe.get(e.targetId);r&&(e.facing=Math.atan2(r.pos.y-e.pos.y,r.pos.x-e.pos.x))}let n=Pe.useAbility(Ye,i),s=cd.find(r=>r.a.id===i);return s&&(s.el.classList.add("flash"),setTimeout(()=>s.el.classList.remove("flash"),120)),n}function Tm(i){let e=Se("#stick").getBoundingClientRect(),t=e.left+e.width/2,n=e.top+e.height/2,s=i.clientX-t,r=i.clientY-n,o=Math.hypot(s,r),a=e.width/2;o>a&&(s*=a/o,r*=a/o),$r.x=s/a,$r.y=r/a,Se("#knob").style.transform=`translate(${s}px,${r}px)`}function Am(i){ju.setFromCamera(new Me(i.clientX/innerWidth*2-1,-(i.clientY/innerHeight)*2+1),hn);for(let n of zs)if(ju.intersectObject(n.view.root,!0).length){Lt(Pe.get(Ye).pos,n.def.pos)<n.def.talkRange+1.5?Cm(n):Pc("Walk closer to talk");return}let e=null,t=1e9;for(let n of Hn){if(!Pe.get(n.id).alive)continue;let r=ju.intersectObject(n.view.root,!0)[0];r&&r.distance<t&&(t=r.distance,e=n)}e&&Pe.setTarget(Ye,e.id)}function Rm(){let i=Pe.get(Ye);return zs.find(e=>i.alive&&Lt(i.pos,e.def.pos)<=e.def.talkRange)}function Lc(){let i=Rm();i&&Cm(i)}function Mc(i,e,t,n){ki=!0,Pe.setMoveIntent(Ye,0,0),Bn.clear();let s=Se("#dialog");s.style.display="block",Se("#dlg-name").textContent=i.def.name,Se("#dlg-title").textContent=i.def.title,Se("#dlg-port").style.backgroundImage=`url(${Wr.warden})`;let r=0,o=()=>{Se("#dlg-text").textContent=e[r];let a=r===e.length-1;Se("#dlg-ok").textContent=a?t:"Continue",Se("#dlg-ok").onclick=()=>{ut.resume(),a?(hd(),n?.()):(r++,o())}};o(),i.view.play("wave"),ut.whoosh(.2)}function hd(){ki=!1,Se("#dialog").style.display="none"}function Cm(i){let e=Xt,t=vt.quest;e.state==="available"?Mc(i,t.offer,t.accept,()=>{e.accept(),Pe.giveGear(Ye,t.giveOnAccept),i.view.play("give"),ym(t.giveOnAccept),setTimeout(()=>ps("cross",`<b>${t.name}:</b> ${t.progressHint}`,7),2600)}):e.state==="active"?Mc(i,[`${e.progress} down, ${t.objective.count-e.progress} to go. ${t.progressHint}`],"On my way"):e.state==="ready"?Mc(i,t.turnIn,t.complete,()=>{e.turnIn(),Pe.giveGear(Ye,t.reward),i.view.play("give"),ym(t.reward),Im(300,cn(Pe.get(Ye),3.2)),setTimeout(()=>{Se("#done").style.display="grid",ut.boom(.3)},2200)}):Mc(i,[t.after],"Farewell")}function ym(i){let e=vt.items[i];kt.equip(i,!0),Lm(i,e.name,1,!0);let t=hs.abilities.filter(n=>n.requires===i).map(n=>n.name);Ui(i==="sword"?"Sword equipped!":"Shield equipped!","#f6d27a",2),nd(`Received: <em>${e.name}</em>`,"item"),nd(`New skills: <em>${t.join(", ")}</em>`,"item"),ut.clang(1),Fi.push(kr(Mn,Pe.get(Ye).pos,{radius:3,color:"#ffd27a",life:.6})),i==="sword"&&setTimeout(()=>ps("skills1",vn?"Tap a wolf to target it. Your sword swings by itself up close. Tap the glowing skills to use them.":"Click a wolf (or press <b>Tab</b>) to target it. Your sword swings by itself up close. Skills <b>1</b> Cleaving Strike and <b>2</b> Vanguard Charge are now unlocked.",7),9e3),i==="shield"&&setTimeout(()=>ps("skills2",`Shield skills unlocked: <b>${vn?"":"3 "}Shield Bash</b> interrupts gold cast bars, <b>${vn?"":"4 "}Bulwark</b> blocks (use it just before a hit for a Perfect Block), <b>${vn?"":"5 "}Challenging Roar</b> taunts.`,8),2500)}function Im(i,e){for(In.cur+=i,e&&_n(e,`+${i} XP`,"xp");In.level<Ac.length-1&&In.cur>=Ac[In.level];)In.cur-=Ac[In.level],In.level++,Se("#plvl").textContent=In.level,setTimeout(()=>{Ui(`Level ${In.level}!`,"#e7b6ff",2.2),ut.clang(1.1),Fi.push(kr(Mn,Pe.get(Ye).pos,{radius:2.6,color:"#d68cff",life:.7}))},400);Pm()}function Pm(){let i=Ac[In.level]??1;Se("#xp i").style.transform=`scaleX(${Math.min(1,In.cur/i)})`,Se("#xp b").textContent=`Level ${In.level} \xB7 ${In.cur} / ${i} XP`}function Lm(i,e,t,n=!1){let s=id.get(i)??{name:e,count:0,equipped:n};s.count+=t,id.set(i,s),Dm(),!n&&Se("#bag").style.display!=="block"&&(sd+=t,Se("#bagcount").textContent=sd,Se("#bagcount").style.display="block")}function Dm(){let i=Se("#baggrid");i.innerHTML="";let e=[...id.entries()];for(let t=0;t<15;t++){let n=document.createElement("div");n.className="bslot";let s=e[t];if(s){let[r,o]=s;n.innerHTML=`${Bb[r]??"?"}${o.count>1?`<b>${o.count}</b>`:""}`,o.equipped&&(n.style.boxShadow="inset 0 0 6px #000,0 0 0 2px #d9a632"),n.onclick=()=>{Se("#bagtip").textContent=`${o.name}${o.equipped?" (equipped)":o.count>1?` \xD7${o.count}`:""}`}}i.appendChild(n)}}function ud(i){let e=Se("#bag"),t=i??e.style.display!=="block";e.style.display=t?"block":"none",t&&(sd=0,Se("#bagcount").style.display="none")}function kb(){let i=vt.bounds,e=Vr.ppm,t=(i.maxX-i.minX)*e,n=(i.maxY-i.minY)*e,s=document.createElement("canvas");s.width=t,s.height=n;let r=s.getContext("2d"),o=h=>(h-i.minX)*e,a=h=>(h-i.minY)*e;r.fillStyle="#5d7d3a",r.fillRect(0,0,t,n);for(let h=0;h<140;h++)r.fillStyle=`rgba(${h%2?"120,150,70":"70,100,40"},0.18)`,r.beginPath(),r.arc(h*97%88*e,h*53%80*e,(3+h%5)*e,0,7),r.fill();r.strokeStyle="#b59a68",r.lineWidth=3.2*e,r.lineCap="round",r.beginPath(),r.moveTo(o(0),a(i.maxY)),r.lineTo(o(0),a(-14)),r.lineTo(o(-1),a(-30)),r.stroke(),r.lineWidth=2.2*e,r.beginPath(),r.moveTo(o(-14),a(15)),r.lineTo(o(14),a(15)),r.stroke();let c=vt.river;r.fillStyle="#3d8fb0",r.fillRect(0,a(c.y-c.halfWidth),t,c.halfWidth*2*e),r.fillStyle="rgba(200,240,255,.35)",r.fillRect(0,a(c.y-.4),t,.8*e),r.fillStyle="#8a6438",r.fillRect(o(-c.bridgeHalfWidth),a(c.y-c.halfWidth-.6),c.bridgeHalfWidth*2*e,(c.halfWidth*2+1.2)*e),r.strokeStyle="#7a5a34",r.lineWidth=.4*e;for(let h of Os.fences)r.beginPath(),r.moveTo(o(h.x1),a(h.y1)),r.lineTo(o(h.x2),a(h.y2)),r.stroke();for(let h of Os.trees)r.fillStyle=h.kind==="pine"?"#2c5a2c":"#3e6e2a",r.beginPath(),r.arc(o(h.x),a(h.y),1.3*h.s*e,0,7),r.fill();r.fillStyle="#8f8a80";for(let h of Os.rocks)r.beginPath(),r.arc(o(h.x),a(h.y),Math.max(.5,h.r)*e,0,7),r.fill();for(let h of Os.houses)r.save(),r.translate(o(h.x),a(h.y)),r.rotate(-h.rot),r.fillStyle=h.roof==="thatch"?"#c9a250":"#b0553a",r.strokeStyle="#2a1a0c",r.lineWidth=.35*e,r.fillRect(-h.w/2*e,-h.d/2*e,h.w*e,h.d*e),r.strokeRect(-h.w/2*e,-h.d/2*e,h.w*e,h.d*e),r.restore();let l=r.createRadialGradient(t/2,n/2,Math.min(t,n)*.42,t/2,n/2,Math.max(t,n)*.62);l.addColorStop(0,"rgba(70,60,50,0)"),l.addColorStop(1,"rgba(70,60,50,.9)"),r.fillStyle=l,r.fillRect(0,0,t,n),Vr.bg=s}function Hb(i){Vr.bg||kb();let e=Um.width,t=Vr.ppm,n=vt.bounds,s=e/(Vr.view*2*t);qe.save(),qe.clearRect(0,0,e,e),qe.beginPath(),qe.arc(e/2,e/2,e/2,0,7),qe.clip(),qe.fillStyle="#4a4036",qe.fillRect(0,0,e,e),qe.translate(e/2,e/2),qe.scale(s,s),qe.drawImage(Vr.bg,-(i.pos.x-n.minX)*t,-(i.pos.y-n.minY)*t);let r=(h,u)=>[(h-i.pos.x)*t,(u-i.pos.y)*t];for(let h of Hn){let u=Pe.get(h.id);if(!u.alive)continue;let[d,f]=r(u.pos.x,u.pos.y);qe.fillStyle=u.defId===xn.id?"#ff7a2a":"#e23a2a",qe.strokeStyle="#000",qe.lineWidth=2/s,qe.beginPath(),qe.arc(d,f,(u.defId===xn.id?9:6)/s,0,7),qe.fill(),qe.stroke(),i.targetId===h.id&&(qe.strokeStyle="#ffd23a",qe.lineWidth=3/s,qe.beginPath(),qe.arc(d,f,11/s,0,7),qe.stroke())}let o=vt.npcs[0],[a,c]=r(o.pos.x,o.pos.y),l=Xt.state==="available"?"!":Xt.state==="ready"?"?":"";qe.fillStyle="#ffd23a",qe.beginPath(),qe.arc(a,c,7/s,0,7),qe.fill(),qe.strokeStyle="#000",qe.lineWidth=2/s,qe.stroke(),l&&(qe.font=`800 ${26/s}px Cinzel, serif`,qe.textAlign="center",qe.lineWidth=4/s,qe.strokeText(l,a,c-10/s),qe.fillText(l,a,c-10/s)),qe.restore(),qe.save(),qe.translate(e/2,e/2),qe.rotate(i.facing+Math.PI/2),qe.fillStyle="#fff",qe.strokeStyle="#000",qe.lineWidth=3,qe.beginPath(),qe.moveTo(0,-16),qe.lineTo(11,12),qe.lineTo(0,6),qe.lineTo(-11,12),qe.closePath(),qe.fill(),qe.stroke(),qe.restore()}function zb(){let i=vt.quest,e=Xt,t=Se("#tracker"),n=`<h4>${i.name}</h4>`;e.state==="available"?n+='<div class="obj">Talk to <b>Warden Brannoc</b> in the village square.</div>':e.state==="active"?n+=`<div class="obj">${i.objective.text}: <b>${e.progress} / ${i.objective.count}</b></div><div class="sub">Across the bridge, north of the river.</div>`:e.state==="ready"?n+=`<div class="obj done">${i.objective.text}: <b>${i.objective.count} / ${i.objective.count}</b></div><div class="obj">Return to <b>Warden Brannoc</b>.</div>`:n+='<div class="obj done">Complete</div><div class="sub">Optional: the Gnarlwood Brute, north-east clearing (Elite).</div>',t._last!==n&&(t.innerHTML=n,t._last=n,t.classList.remove("pulse"),t.offsetWidth,t.classList.add("pulse"))}function rd(){let i=Pe.get(Ye);if(Xt.state==="available"||Xt.state==="ready")return vt.npcs[0].pos;if(Xt.state==="active"){let e=Hn.map(s=>Pe.get(s.id)).filter(s=>s.alive&&s.defId===Qn.id).sort((s,r)=>Lt(s.pos,i.pos)-Lt(r.pos,i.pos))[0],t=e?e.pos:{x:0,y:-20},n=vt.river;return(i.pos.y-n.y)*(t.y-n.y)<0&&Math.abs(i.pos.x)>n.bridgeHalfWidth-.4?{x:0,y:n.y+Math.sign(i.pos.y-n.y)*(n.halfWidth+2)}:t}return null}function Gr(i){let e=Oi.get(i);e&&(e.remove(),Oi.delete(i),Rc.add(e))}function Vb(i){let e=Pe.get(Ye);for(let t of Xt.onEvents(Pe,i,Ye))t.type==="progress"&&(_n(cn(e,2.8),`${vt.quest.objective.text} ${t.progress}/${vt.quest.objective.count}`,"gold"),ut.clang(.5)),t.type==="ready"&&(Ui("Quest objective complete!","#9fe870",2),ps("return","<b>Well done!</b> Return to <b>Warden Brannoc</b> in the village for your reward.",7));for(let t of i){let n=Rb(t.id),s=Pe.get(t.id);switch(t.type){case"cast_start":n?((t.telegraph==="cone"||t.telegraph==="circle")&&(Gr(t.id),Oi.set(t.id,Gp(Mn,{shape:t.shape,center:t.center,dir:t.dir,windup:t.windup,color:t.interruptible?"#ffb21a":"#ff4a12"}))),Lt(s.pos,e.pos)<16&&ut.warn(t.ability==="root_slam"||t.ability==="sap_frenzy"||t.ability==="wolf_lunge"?.8:.35),(t.targetId===Ye||t.ability==="root_slam"||t.ability==="sap_frenzy")&&ps(t.ability)):t.id===Ye&&(t.ability==="cleaving_strike"&&(kt.play("cleave",{duration:.5}),ut.whoosh()),t.ability==="shield_bash"&&kt.play("bash"),t.ability==="challenging_roar"&&(kt.play("roar"),ut.roar(.6),Fi.push(kr(Mn,e.pos,{radius:8,color:"#ffcf6a",life:.5})),Ui("Challenging Roar!","#ffcf6a")),t.ability==="bulwark"&&ut.clang(.4));break;case"swing":t.id===Ye&&(kt.play(t.attack==="fist"?"punch":"swing",{duration:t.attack==="fist"?.42:.62}),ut.whoosh(t.attack==="fist"?.25:.5));break;case"dash_start":t.id===Ye&&(kt.play("charge"),ut.whoosh(1));break;case"impact":{if(n){let r=Oi.get(t.id);r&&(r.impact(),Oi.delete(t.id),Rc.add(r)),t.ability==="root_slam"&&(xt.shake=.45,ut.boom(),Fi.push(kr(Mn,t.center,{radius:4.2,color:"#d8b27a",life:.5}))),(t.ability==="bark_swipe"||t.ability==="wolf_bite")&&ut.whoosh(.5),t.ability==="wolf_lunge"&&(Fi.push(kr(Mn,t.center,{radius:1.8,color:"#d8b27a",life:.35})),ut.whoosh(1)),t.ability==="grasping_roots"&&(Fi.push(Vp(Mn,t.center,xn.abilities.find(o=>o.id==="grasping_roots").shape.radius)),ut.crack()),t.ability==="sap_frenzy"&&(ut.roar(1),xt.shake=.3,Ui("The Brute is enraged!","#ff5a3a"))}break}case"damage":{let r=Pe.get(t.id);if(n){n.view.flash();let o=t.crit||t.ability==="cleaving_strike"||t.ability==="shield_bash"||t.ability==="vanguard_charge";t.by===Ye&&(Fs=Math.max(Fs,t.crit?.1:o?.075:.05),t.crit&&(xt.shake=Math.max(xt.shake,.18))),_n(cn(r,Di(r)+.2),t.crit?`${t.amount}!`:`${t.amount}`,t.crit?"crit":"",t.crit),ut.hit(t.crit?1.3:o?1:t.ability==="fist"?.5:.75)}else if(t.id===Ye){if(t.perfect)break;let o=`-${t.amount}${t.blocked?" (blocked)":""}${t.absorbed?` (${t.absorbed} absorbed)`:""}`;_n(cn(r,2.4),t.amount===0&&t.absorbed?`Absorbed ${t.absorbed}`:o,t.amount===0?"info":"taken"),t.amount>45&&(xt.shake=Math.max(xt.shake,.25)),t.blocked?ut.clang(.7):ut.hurt(),t.amount>=25&&!kt.acting&&e.alive&&!e.cast&&kt.play("hit"),Se("#pf").animate([{boxShadow:"0 0 0 2px #f33,0 0 18px #f33"},{boxShadow:""}],300),e.hp/e.maxHp<.35&&ps("lowhp","<b>Low health!</b> Step away from the fight: out of combat you heal quickly.",5)}break}case"perfect_block":_n(cn(e,2.6),"PERFECT BLOCK","gold",!0),Ui("Perfect Block!"),ut.clang(1.2),Fs=.12,xt.shake=.2,kt.flashRune();break;case"interrupted":n&&(Gr(t.id),_n(cn(s,Di(s)+.4),"INTERRUPTED","gold",!0),Ui("Interrupted!"),ut.clang(1.1),Fs=.12);break;case"cast_cancel":n&&Gr(t.id);break;case"unstoppable":n&&_n(cn(s,Di(s)+.4),"Unstoppable","info");break;case"immune":n&&_n(cn(s,Di(s)+.2),"Evade","info");break;case"ability_fail":{let r={cooldown:"That skill is not ready yet",mana:"Not enough mana",range:"Out of range",no_target:"You have no target",stunned:"You cannot do that while stunned",dead:"You are dead"};t.id===Ye&&r[t.reason]&&(Pc(r[t.reason]),ut.error());break}case"status":t.id===Ye&&(t.status==="knockdown"||t.status==="root")&&_n(cn(e,2.6),t.status==="root"?"Rooted":"Knocked down","taken"),n&&t.status==="exposed"&&_n(cn(s,Di(s)+.6),"Exposed","info");break;case"absorb":t.id===Ye&&_n(cn(e,2.6),`Shield ${t.amount}`,"info");break;case"alert":n&&(_n(cn(s,Di(s)+.5),"!","crit",!0),Lt(s.pos,e.pos)<14&&ut.roar(s.defId===Qn.id?.2:.35),Pe.hasGear(e,"sword")||ps("nosword","You have no weapon yet! Get back to <b>Warden Brannoc</b> in the village for a sword.",6));break;case"evade_start":n&&(Gr(t.id),_n(cn(s,Di(s)+.4),"Evading","info"),e.targetId===t.id&&Pe.setTarget(Ye,null));break;case"death":if(n&&(Im(s.defId===xn.id?220:45,cn(s,Di(s)+.9)),Gr(t.id),e.targetId===t.id&&Pe.setTarget(Ye,null),ut.boom(s.defId===xn.id?.6:.2),s.defId===xn.id&&Ui("The Gnarlwood Brute falls!","#9fe870",2)),t.id===Ye){Se("#hint").style.display="none",Se("#dead").style.display="grid",ut.boom(.4);for(let r of[...Oi.keys()])Gr(r)}break;case"loot":if(t.items?.length&&t.to===Ye)for(let r of t.items)nd(`Loot: <em>${r.name}</em> \xD7${r.count}`),Lm(r.item,r.name,r.count);break;case"respawn":t.id===Ye&&(Se("#dead").style.display="none",_n(cn(e,2.4),"Back in the village","heal"));break}}}function Om(i){requestAnimationFrame(Om);let e=Math.min(.1,(i-od)/1e3);if(od=i,ms+=e,bn==="create"||bn==="loading")return Wb(e);if(bn!=="play")return;let t=0,n=0;ki||((Bn.has("w")||Bn.has("arrowup"))&&(n+=1),(Bn.has("s")||Bn.has("arrowdown"))&&(n-=1),(Bn.has("d")||Bn.has("arrowright"))&&(t+=1),(Bn.has("a")||Bn.has("arrowleft"))&&(t-=1),Hs!=null&&(t=$r.x,n=-$r.y));let s=t,r=-n,o=Math.hypot(s,r);for(o>1&&(s/=o,r/=o),Cc&&({mx:s,my:r}=qb(s,r)),Pe.setMoveIntent(Ye,s,r),ld(!1),ed+=e*Nm;ed>=Qu;)Pe.step(Qu),ed-=Qu,Vb(Pe.drainEvents());let a=Pe.get(Ye),c=Fs>0?e*.05:e;Fs=Math.max(0,Fs-e),kt.root.position.set(a.pos.x,0,a.pos.y),kt.root.rotation.y=Math.PI/2-a.facing,kt.root.position.y=td(a.pos)?.31:0,kt.update(c,{moving:a.moving||!!a.dash,speed:Pe.has(a,"block")?.5:1,blocking:Pe.has(a,"block"),stunned:Pe.has(a,"knockdown")||Pe.has(a,"stun"),dead:!a.alive,dashing:!!a.dash,combat:Pe.inCombat(a)});for(let p of Hn){let y=Pe.get(p.id);p.view.root.position.set(y.pos.x,td(y.pos)?.31:0,y.pos.y),p.view.root.rotation.y=Math.PI/2-y.facing,p.view.root.visible=y.alive||!y._corpseGone;let g=y.cast;p.view.update(c,{moving:y.moving,fast:y.ai.state==="evade"||y.ai.state==="combat",cast:g?{abilityId:g.abilityId,phase:g.phase,progress:g.phase==="windup"?(Pe.time-g.start)/Math.max(.001,g.impactAt-g.start):1,recoveryT:Pe.time-g.impactAt}:null,enraged:Pe.has(y,"enraged"),stunned:Pe.ccd(y),dead:!y.alive,combat:y.ai.state==="combat"});let m=Oi.get(p.id);m&&g&&g.phase==="windup"&&m.update((Pe.time-g.start)/Math.max(.001,g.impactAt-g.start))}for(let p of zs){let y=Lt(a.pos,p.def.pos)<9,g=Math.atan2(a.pos.y-p.def.pos.y,a.pos.x-p.def.pos.x),m=Math.PI/2-p.view.root.rotation.y,_=(y?g:p.def.facing)-m;_=Math.atan2(Math.sin(_),Math.cos(_)),p.view.root.rotation.y=Math.PI/2-(m+_*Math.min(1,e*4)),p.view.update(e,{});let b=Xt.state==="available"?["!","#ffd23a"]:Xt.state==="ready"?["?","#ffd23a"]:Xt.state==="active"?["?","#9a9a9a"]:null,v=b?b.join():"";p.state!==v&&(p.state=v,b&&p.marker.draw(...b),p.marker.spr.visible=!!b),p.marker.spr.position.y=2.75+Math.sin(ms*2.5)*.08}for(let p=Fi.length-1;p>=0;p--)Fi[p].tick()||Fi.splice(p,1);for(let[p,y]of[...Oi])y.tick()||Oi.delete(p);for(let p of Rc)p.tick()||Rc.delete(p);$u.tick(ms,e,a.pos);let l=rd(),h=l?Lt(l,a.pos):0;if(fs.visible=!!l&&h>7&&a.alive&&!ki,fs.visible){let p=Math.atan2(l.y-a.pos.y,l.x-a.pos.x);fs.position.set(a.pos.x+Math.cos(p)*1.6,td(a.pos)?.33:.03,a.pos.y+Math.sin(p)*1.6),fs.rotation.z=-p-Math.PI/2,fs.material.opacity=.55+Math.sin(ms*5)*.25}let u=1-Bt.smoothstep(xt.dist,3.2,12),d=Bt.lerp(xt.pitch,.22,u);xt.target.lerp(new P(a.pos.x,Bt.lerp(1,kt?kt.height*.62:1.2,u),a.pos.y),1-Math.exp(-e*8));let f=new P(Math.sin(xt.yaw)*Math.cos(d),Math.sin(d),Math.cos(xt.yaw)*Math.cos(d)).multiplyScalar(xt.dist);if(hn.position.copy(xt.target).add(f),xt.shake>0){xt.shake=Math.max(0,xt.shake-e*1.6);let p=xt.shake*xt.shake*.9;hn.position.x+=(Math.random()-.5)*p,hn.position.y+=(Math.random()-.5)*p}hn.lookAt(xt.target),$u.sun.position.set(xt.target.x-14,30,xt.target.z+12),$u.sun.target.position.copy(xt.target),Xb(e),Bi.render(Mn,hn)}function td(i){let e=vt.river;return Math.abs(i.x)<e.bridgeHalfWidth+.3&&Math.abs(i.y-e.y)<e.halfWidth+1.3}function Wb(i){if(!kn){Bi.render(ln,hn);return}St.t+=i,bm*=.9,kn.root.rotation.y=St.yaw,kn.update(i,{});let e=kn.height;St.zoomWas!==St.zoom&&(St.zoomWas=St.zoom,St.zUser=null);let t=St.zUser??(St.zoom==="face"?1:0);St.z+=(t-St.z)*(1-Math.exp(-i*6));let n=St.z,s=Math.min(1,n),r=innerWidth>innerHeight;kn.root.updateMatrixWorld(!0);let o=kn.head.getWorldPosition(new P).y+.1,a=Bt.lerp,c=new P(r?a(.7,.32,s)*(1-Math.max(0,n-1)*1.2):0,a(e*.52,o,s),0),l=new P(c.x,c.y+a(.2,.03,s),a(r?4.3:6.2,r?1.35:1.9,s)-Math.max(0,n-1)*2.4);if(!r){let h=a(1.55,.46,s);c.y-=h,l.y-=h}hn.position.lerp(l,1-Math.exp(-i*10)),St.look=(St.look??c.clone()).lerp(c,1-Math.exp(-i*6)),hn.lookAt(St.look),Bi.render(ln,hn)}function Xb(i){let e=Pe.get(Ye);xc(Zu,e.hp/e.maxHp,`${Math.ceil(e.hp)} / ${e.maxHp}`),Zu.abs.style.transform=`scaleX(${e.absorb>0?Math.min(1,e.absorb/e.maxHp):0})`,Zu.abs.style.left=`${e.hp/e.maxHp*100}%`,xc(Ib,e.mana/e.maxMana,`${Math.floor(e.mana)} / ${e.maxMana}`),dm(Se("#pauras"),pm(e));let t=e.targetId?Pe.get(e.targetId):null,n=!!(t&&t.alive);if(Se("#tf").classList.toggle("hidden",!n),n){let o=t.def;Se("#tname").textContent!==o.name&&(Se("#tname").textContent=o.name,Se("#trank").textContent=`${o.level}`,Se("#tclass").textContent=o.rank==="Elite"?"Elite":"",Se("#tf").classList.toggle("elite",o.rank==="Elite"),Se("#tport").style.backgroundImage=`url(${Wr[o.id]})`),xc(Pb,t.hp/t.maxHp,`${Math.ceil(t.hp)} / ${t.maxHp}`),dm(Se("#tauras"),pm(t));let a=t.cast&&t.cast.phase==="windup"?t.cast:null;Se("#tcast").classList.toggle("on",!!a),a&&(Se("#tcast").classList.toggle("locked",!a.ab.interruptible),xc(Lb,(Pe.time-a.start)/(a.impactAt-a.start),`${Gb[a.abilityId]}${a.ab.interruptible?" \xB7 interruptible":""}`))}for(let o of Hn){let a=Pe.get(o.id);if(!(a.alive&&Lt(a.pos,e.pos)<22)){o.plate.el.style.display!=="none"&&(o.plate.el.style.display="none");continue}let l=gm(new P(a.pos.x,Di(a)+.25,a.pos.y));o.plate.el.style.display=l.behind?"none":"block",o.plate.el.style.transform=`translate(${l.x}px,${l.y}px) translate(-50%,-100%)`,o.plate.el.classList.toggle("targeted",e.targetId===o.id),o.plate.el.classList.toggle("angry",a.ai.state==="combat"),o.plate.hp.style.transform=`scaleX(${a.hp/a.maxHp})`;let h=a.cast&&a.cast.phase==="windup"?a.cast:null;o.plate.cast.classList.toggle("on",!!h),h&&(o.plate.cast.classList.toggle("locked",!h.ab.interruptible),o.plate.castV.style.transform=`scaleX(${(Pe.time-h.start)/(h.impactAt-h.start)})`)}let s=Rm(),r=Se("#talk");s&&!ki?(r.style.display="block",r.textContent=vn?`Talk to ${s.def.name}`:`Press E to talk to ${s.def.name}`):r.style.display="none";for(let o of cd){let a=!Pe.hasGear(e,o.a.requires);o.el.classList.toggle("locked",a),o.wasLocked&&!a&&(o.el.classList.remove("unlock"),o.el.offsetWidth,o.el.classList.add("unlock")),o.wasLocked=a;let c=Pe.cooldownLeft(e,o.a.id);o.cd.style.setProperty("--a",`${(c>0?c/o.a.cooldown:0)*360}deg`),o.cdt.textContent=c>0?c<3?c.toFixed(1):Math.ceil(c):"",o.el.classList.toggle("nomana",!a&&e.mana<o.a.cost.mana),o.el.classList.toggle("range",!!(o.a.requiresTarget&&t&&t.alive&&Lt(t.pos,e.pos)>o.a.range+t.radius)),o.el.classList.toggle("active",o.a.id==="bulwark"&&Pe.has(e,"block"));let l=c<=0;l&&!o.wasReady&&(o.el.classList.remove("ready-pop"),o.el.offsetWidth,o.el.classList.add("ready-pop")),o.wasReady=l}zb(),Hb(e);for(let o=Tc.length-1;o>=0;o--){let a=Tc[o];a.t+=i;let c=a.t/a.life,l=gm(a.pos.clone().add(new P(0,c*1.4,0)));a.el.style.left=`${l.x}px`,a.el.style.top=`${l.y}px`,a.el.style.opacity=c<.7?1:1-(c-.7)/.3;let h=a.big?1+Math.max(0,.5-a.t*4):1+Math.max(0,.3-a.t*3);a.el.style.transform=`translate(-50%,-50%) scale(${h})`,c>=1&&(a.el.remove(),Tc.splice(o,1))}wc>0&&(wc-=i,wc<=0&&(Se("#err").style.opacity=0)),Ec>0&&(Ec-=i,Ec<=0&&Se("#banner").classList.remove("on")),Sc>0&&(Sc-=i,Sc<=0&&(Se("#hint").style.display="none")),e.alive||(Se("#deadt").textContent=`Back in the village in ${Math.max(0,Math.ceil(wm.playerRespawnDelay-(Pe.time-e.deadAt)))}\u2026`)}function qb(){let i=Pe.get(Ye);if(!i.alive)return{mx:0,my:0};if(ki)return ms-bc>.6&&(bc=ms,Se("#dlg-ok").click()),{mx:0,my:0};let e=(r,o=.5)=>{let a=Lt(r,i.pos);return a>o?{mx:(r.x-i.pos.x)/a,my:(r.y-i.pos.y)/a}:{mx:0,my:0}},t=Hn.map(r=>Pe.get(r.id)).find(r=>r.alive&&r.ai.state==="combat"&&r.targetId===Ye&&r.defId===Qn.id);if(Xt.state==="available"||Xt.state==="ready"||Xt.state==="done"&&!xm.includes("done")){if(Xt.state==="done")return xm.push("done"),{mx:0,my:0};if(!t){let r=zs[0];if(Lt(r.def.pos,i.pos)<=r.def.talkRange-.5)return ms-bc>.6&&(bc=ms,Lc()),{mx:0,my:0};let o=rd()??r.def.pos,a=vt.river,c=i.pos.y<a.y+a.halfWidth+1&&Math.abs(i.pos.x)>1?{x:0,y:i.pos.y<a.y-a.halfWidth-1?a.y-a.halfWidth-2:a.y+a.halfWidth+2}:o;return e(Lt(c,i.pos)<.8?{x:0,y:a.y+a.halfWidth+3}:c)}}if(Xt.state==="done")return{mx:0,my:0};let n=t??(()=>{let r=rd();return r?{pos:r,waypoint:!0}:null})();if(!n)return{mx:0,my:0};if(n.waypoint){let r=Hn.map(o=>Pe.get(o.id)).filter(o=>o.alive&&o.defId===Qn.id).sort((o,a)=>Lt(o.pos,i.pos)-Lt(a.pos,i.pos))[0];return r&&Lt(r.pos,i.pos)<8&&Math.sign(r.pos.y-vt.river.y)===Math.sign(i.pos.y-vt.river.y)?(Pe.setTarget(Ye,r.id),s(r)):e(n.pos)}return Pe.setTarget(Ye,n.id),s(n);function s(r){let o=Lt(r.pos,i.pos),a=r.cast;if(a&&a.phase==="windup"&&a.abilityId==="wolf_lunge"&&Lt(a.point,i.pos)<2.2){let c=i.pos.x-a.point.x,l=i.pos.y-a.point.y,h=Math.hypot(c,l)||1;return{mx:-l/h,my:c/h}}return o>6&&Pe.canUse(Ye,"vanguard_charge")===null&&Yr("vanguard_charge"),o<3&&Pe.canUse(Ye,"cleaving_strike")===null&&Yr("cleaving_strike"),o>1.9?{mx:(r.pos.x-i.pos.x)/o,my:(r.pos.y-i.pos.y)/o}:{mx:0,my:0}}}var Se,vn,vb,Cc,_m,ui,Bi,hn,ut,Mm,ad,Ni,qu,ln,ke,kn,St,bm,Eb,cm,Yu,lm,Mn,Os,$u,wm,Pe,Ye,Xt,Hn,zs,kt,hm,Ic,Zu,Ib,Pb,Lb,xc,X1,cd,zo,Db,fm,pm,wc,Ec,Sc,mm,Nb,Tc,_c,vc,Ju,Wr,Bn,Lt,xt,Xr,Hs,$r,Sm,ju,ki,Ac,In,Bb,id,sd,Vr,Um,qe,fs,Oi,Rc,Fi,Fs,Gb,cn,Di,bn,Qu,ed,od,Nm,ms,xm,bc,Fm=Rt(()=>{ci();wp();Ip();Lp();Up();Np();Fp();Bp();kp();Hp();Hu();Xp();Yp();Zp();Kp();sm();rm();am();Se=i=>document.querySelector(i),vn=matchMedia("(pointer:coarse)").matches,vb=new URLSearchParams(location.search),Cc=vb.get("auto"),_m="ags.character.v1",ui=Se("#game"),Bi=new bo({canvas:ui,antialias:!0,preserveDrawingBuffer:!!Cc});Bi.setPixelRatio(Math.min(devicePixelRatio,vn?1.75:2));Bi.shadowMap.enabled=!0;Bi.shadowMap.type=Hh;Bi.toneMapping=Gh;Bi.toneMappingExposure=1.05;hn=new Ft(36,1,.1,300);addEventListener("resize",vm);vm();ut=$p(),Mm=i=>new Promise((e,t)=>new uc().parse(i,"",e,t)),ad=null,Ni={male:null,female:null,hair:{},beard:{}},qu={long_wavy:"female",short_swept:"male"};ln=new Ar;ln.background=new Re("#1c140d");ln.fog=new Rs("#1c140d",8,18);{ln.add(new rs("#ffe9c8","#3a2a1a",1.4));let i=new Jn("#ffe2b0",2.6);i.position.set(2.5,4,3.5),i.castShadow=!0,i.shadow.mapSize.set(2048,2048),i.shadow.bias=-8e-4,i.shadow.normalBias=.03,ln.add(i);let e=new Jn("#7fd8e0",1.6);e.position.set(-3,2.5,-3),ln.add(e);let t=new Kn("#ff9a40",6,8,2);t.position.set(-2.2,.6,1.5),ln.add(t);let n=new $e(new at(1.1,1.25,.25,32),new Je({color:"#6b5a48",roughness:.85}));n.position.y=-.125,n.receiveShadow=!0,ln.add(n);let s=new $e(new An(1.12,.03,8,64),new Je({color:"#d9a632",metalness:.8,roughness:.3}));s.rotation.x=Math.PI/2,ln.add(s);let r=new $e(new ri(12,48),new Je({color:"#2a2016",roughness:1}));r.rotation.x=-Math.PI/2,r.position.y=-.25,r.receiveShadow=!0,ln.add(r);for(let o=0;o<2;o++){let a=new $e(new qt(1,3),new Je({color:"#2f7f86",side:bt}));a.position.set(o?2.2:-2.2,1.6,-2.6),ln.add(a);let c=new $e(new je(1.1,.12,.12),new Je({color:"#d9a632",metalness:.7}));c.position.set(o?2.2:-2.2,3.1,-2.6),ln.add(c)}}ke=wb()??Bo("male"),kn=null,St={yaw:0,zoom:"body",t:0,z:0,zWant:0,zUser:null},bm=0;Eb={male:["Aldric","Bren","Corvan","Doran","Edric","Garrow","Halden","Kael","Torvin","Rowan"],female:["Aelys","Brenna","Cerys","Elowen","Isolde","Maren","Nessa","Rhosyn","Sorcha","Talia"]};cm=0,Yu=new Map,lm=Promise.resolve();for(let i of document.querySelectorAll("#cc-tabs button"))i.onclick=()=>{document.querySelectorAll("#cc-tabs button").forEach(e=>e.classList.toggle("on",e===i)),ks()};Se("#cc-random-name").onclick=()=>{let i=Eb[ke.sex];ke.name=i[Math.floor(Math.random()*i.length)],Se("#cc-name").value=ke.name,qr()};Se("#cc-randomize").onclick=()=>{let i=Math.random;ke={...ke,height:i(),sliders:Object.fromEntries(Object.keys(ke.sliders).map(e=>[e,.15+i()*.7])),face:Math.floor(i()*6),jaw:null,nose:null,brow:null,hair:Math.floor(i()*6),hairColor:Math.floor(i()*12),facialHair:Math.floor(i()*6),skin:Math.floor(i()*12),eyes:Math.floor(i()*10)},Bs(),ks()};Se("#cc-name").addEventListener("input",qr);Se("#cc-name").addEventListener("keydown",i=>{i.stopPropagation(),i.key==="Enter"&&qr()&&Se("#cc-enter").click()});{let i=null,e=new Map;ui.addEventListener("pointerdown",n=>{bn==="create"&&(i={x:n.clientX},e.set(n.pointerId,{x:n.clientX,y:n.clientY}))}),addEventListener("pointermove",n=>{if(bn!=="create")return;let s=e.get(n.pointerId);if(s&&e.size>=2){let r=[...e.entries()].find(([c])=>c!==n.pointerId)[1],o=Math.hypot(s.x-r.x,s.y-r.y),a=Math.hypot(n.clientX-r.x,n.clientY-r.y);St.zUser=Bt.clamp((St.zUser??St.z)+(a-o)*.004,0,1.25),s.x=n.clientX,s.y=n.clientY;return}s&&(s.x=n.clientX,s.y=n.clientY),i&&(bm=0,St.yaw+=(n.clientX-i.x)*.01,i.x=n.clientX)});let t=n=>{e.delete(n.pointerId),e.size||(i=null)};addEventListener("pointerup",t),addEventListener("pointercancel",t),ui.addEventListener("wheel",n=>{bn==="create"&&(St.zUser=Bt.clamp((St.zUser??St.z)-n.deltaY*.0015,0,1.25))},{passive:!0})}Mn=new Ar,Os=Dp(vt),$u=om(Mn,vt,Os),wm={...Op,graveyard:vt.graveyard},Hn=[],zs=[],kt=null,hm=hs.id;for(let i of vt.npcs){let e=ko("warden");e.root.position.set(i.pos.x,0,i.pos.y),e.root.rotation.y=Math.PI/2-i.facing,Mn.add(e.root);let t=Cb();t.spr.position.set(i.pos.x,2.75,i.pos.y),Mn.add(t.spr),zs.push({def:i,view:e,marker:t,state:""})}Ic=i=>({v:i.querySelector("i.v"),lag:i.querySelector("i.lag"),abs:i.querySelector("i.absorb"),b:i.querySelector("b")}),Zu=Ic(Se("#php")),Ib=Ic(Se("#pmp")),Pb=Ic(Se("#thp")),Lb=Ic(Se("#tcast")),xc=(i,e,t)=>{e=Math.max(0,Math.min(1,e)),i.v.style.transform=`scaleX(${e})`,i.lag&&(i.lag.style.transform=`scaleX(${e})`),i.b&&t!=null&&(i.b.textContent=t)},X1=Object.fromEntries(hs.abilities.map(i=>[i.id,i.requires])),cd=[],zo=["cleaving_strike","vanguard_charge","shield_bash","bulwark","challenging_roar",null,null],Db=Object.fromEntries(zo.map((i,e)=>[i,e+1]));fm={block:{name:"Bulwark",label:"\u26E8",bg:"#1f5b61"},absorb:{name:"Roar shield",label:"\u25C8",bg:"#5a5a7a"},root:{name:"Rooted",label:"\u2307",bg:"#4a3018",bad:!0},knockdown:{name:"Knocked down",label:"\u2736",bg:"#6a2a10",bad:!0},stun:{name:"Stunned",label:"\u2736",bg:"#6a5a10",bad:!0},daze:{name:"Dazed",label:"~",bg:"#5a5a10",bad:!0},exposed:{name:"Exposed: takes 30% more damage",label:"\u2694",bg:"#7a1a50",bad:!0},enraged:{name:"Frenzy",label:"\u2668",bg:"#8a2a08"},taunted:{name:"Taunted",label:"!",bg:"#6a3a10",bad:!0}},pm=i=>Object.entries(i.statuses).filter(([e,t])=>fm[e]&&t.until>Pe.time).map(([e,t])=>({...fm[e],left:t.until-Pe.time>60?"":Math.ceil(t.until-Pe.time)})),wc=0,Ec=0,Sc=0;mm=new Set,Nb={wolf_lunge:"<b>Lunge!</b> The wolf is crouching to leap at the circle. Step out of it.",bark_swipe:"<b>Bark Swipe:</b> step out of the cone, or press <b>Bulwark</b> just before it lands for a <b>Perfect Block</b>.",root_slam:"<b>Root Slam!</b> Run out of the circle now. It cannot be interrupted.",grasping_roots:"<b>Grasping Roots</b> under you. <b>Shield Bash</b> it (gold bar = interruptible) or step out.",sap_frenzy:"<b>Sap Frenzy:</b> it is about to enrage. <b>Shield Bash</b> interrupts the roar."};Tc=[];_c=new P;vc=null,Ju=new Ar;Wr={},Bn=new Set;addEventListener("keydown",i=>{if(bn!=="play"||i.repeat)return;let e=i.key.toLowerCase();if(Bn.add(e),ki){e==="escape"&&hd(),(e==="e"||e==="enter"||e===" ")&&(i.preventDefault(),Se("#dlg-ok").click());return}let t=Number(i.key);t>=1&&t<=zo.length&&zo[t-1]&&Yr(zo[t-1]),e==="tab"&&(i.preventDefault(),Fb()),e==="escape"&&Pe.setTarget(Ye,null),(e==="e"||e==="f")&&Lc(),(e==="b"||e==="i")&&ud()});addEventListener("keyup",i=>Bn.delete(i.key.toLowerCase()));addEventListener("blur",()=>Bn.clear());Lt=(i,e)=>Math.hypot(i.x-e.x,i.y-e.y);xt={yaw:0,pitch:.94,dist:16.5,target:new P(0,0,20),shake:0};ui.addEventListener("contextmenu",i=>i.preventDefault());ui.addEventListener("wheel",i=>{bn==="play"&&(xt.dist=Bt.clamp(xt.dist+i.deltaY*.012*(xt.dist/12),3.2,26))},{passive:!0});Xr=new Map,Hs=null,$r={x:0,y:0};ui.addEventListener("pointerdown",i=>{if(bn==="play"){if(ut.resume(),ui.setPointerCapture(i.pointerId),Xr.set(i.pointerId,{x:i.clientX,y:i.clientY,sx:i.clientX,sy:i.clientY}),i.pointerType==="touch"&&i.clientX<innerWidth*.45&&i.clientY>innerHeight*.35&&Hs==null){Hs=i.pointerId,Tm(i);return}i.button===0&&i.pointerType==="mouse"&&Am(i)}});ui.addEventListener("pointermove",i=>{let e=Xr.get(i.pointerId);if(e){if(i.pointerId===Hs){Tm(i);return}if(Xr.size>=2&&i.pointerType==="touch"){let t=[...Xr.entries()].filter(([n])=>n!==i.pointerId&&n!==Hs);if(t.length){let n=t[0][1],s=Math.hypot(e.x-n.x,e.y-n.y),r=Math.hypot(i.clientX-n.x,i.clientY-n.y);xt.dist=Bt.clamp(xt.dist*(s/Math.max(1,r)),3.2,26)}}e.x=i.clientX,e.y=i.clientY}});Sm=i=>{let e=Xr.get(i.pointerId);if(Xr.delete(i.pointerId),i.pointerId===Hs){Hs=null,$r.x=$r.y=0,Se("#knob").style.transform="";return}i.pointerType==="touch"&&e&&Math.hypot(e.x-e.sx,e.y-e.sy)<10&&Am(i)};ui.addEventListener("pointerup",Sm);ui.addEventListener("pointercancel",Sm);ju=new rc;Se("#atk").addEventListener("pointerdown",i=>{if(i.preventDefault(),i.stopPropagation(),ut.resume(),bn!=="play"||ki)return;ld(!0),Pe.get(Ye).targetId||Pc("No enemy nearby"),Se("#atk").animate([{transform:"scale(.9)"},{transform:"scale(1)"}],160)});Se("#talk").addEventListener("pointerdown",i=>{i.preventDefault(),i.stopPropagation(),Lc()});ki=!1;Se("#dlg-x").onclick=hd;Ac=[0,200,450,800,1250],In={level:1,cur:0};Bb={sword:'<svg viewBox="0 0 32 32"><path d="M23 4 L28 4 L28 9 L14 23 L9 18Z" fill="#dfe6ee" stroke="#3a4048" stroke-width="1.4"/><path d="M7 16 L16 25" stroke="#b8862e" stroke-width="3" stroke-linecap="round"/><path d="M10 22 L5 27" stroke="#6a4020" stroke-width="3.2" stroke-linecap="round"/><circle cx="4.5" cy="27.5" r="2" fill="#d9a632"/></svg>',shield:'<svg viewBox="0 0 32 32"><path d="M6 5 H26 V15 C26 22, 20 27, 16 29 C12 27, 6 22, 6 15Z" fill="#2f7f86" stroke="#d9a632" stroke-width="2"/><path d="M16 7 V26 M8 13 H24" stroke="#f6d27a" stroke-width="1.6"/></svg>',mossy_pelt:'<svg viewBox="0 0 32 32"><path d="M6 8 C10 4, 22 4, 26 8 L28 20 C24 22, 24 27, 20 27 L12 27 C8 27, 8 22, 4 20Z" fill="#7a6a52" stroke="#2a1e10" stroke-width="1.4"/><path d="M8 10 C14 8, 18 8, 24 10" stroke="#6c9a3a" stroke-width="3" fill="none" stroke-linecap="round"/></svg>',wolf_fang:'<svg viewBox="0 0 32 32"><path d="M10 5 C16 6, 22 6, 24 5 C24 14, 20 23, 15 28 C14 20, 12 12, 10 5Z" fill="#f2ead8" stroke="#5a4a30" stroke-width="1.4"/></svg>'},id=new Map;sd=0;Se("#bagbtn").addEventListener("pointerdown",i=>{i.preventDefault(),i.stopPropagation(),ut.resume(),ud()});Se("#bagx").addEventListener("pointerdown",i=>{i.preventDefault(),i.stopPropagation(),ud(!1)});Dm();Vr={ppm:6,bg:null,view:30};Um=Se("#minimap"),qe=Um.getContext("2d");fs=new $e(new Lr((()=>{let i=new oi;return i.moveTo(0,.55),i.lineTo(.32,0),i.lineTo(.12,.05),i.lineTo(.12,-.35),i.lineTo(-.12,-.35),i.lineTo(-.12,.05),i.lineTo(-.32,0),i.closePath(),i})()),new Et({color:"#ffd27a",transparent:!0,opacity:.8,depthWrite:!1}));fs.rotation.x=-Math.PI/2;fs.renderOrder=3;Mn.add(fs);Oi=new Map,Rc=new Set,Fi=[],Fs=0,Gb=Object.fromEntries([...xn.abilities,...Qn.abilities,...hs.abilities].map(i=>[i.id,i.name])),cn=(i,e)=>new P(i.pos.x,e,i.pos.y),Di=i=>i.defId===xn.id?3.6:1.7;bn="loading",Qu=1/60,ed=0,od=performance.now(),Nm=1,ms=0;xm=[],bc=0;window.__game={get world(){return Pe},get quest(){return Xt},pid:()=>Ye,mobs:Hn,npcs:zs,cam:xt,press:Yr,tryTalk:Lc,get mode(){return bn},get preview(){return kn},get hero(){return kt},camera:hn,stageCam:St,setSpeed:i=>{Nm=i},get look(){return ke},set look(i){ke=i,Bs(),ks()},layout:Os};requestAnimationFrame(Om);Ub();Promise.all([Gu(()=>{},"shield.txt",12e4).then(Mm).then(i=>{ad=i.scene}).catch(i=>console.warn("shield model",i)),bb()]).finally(()=>{try{let i=Xu(0);Wr[Qn.id]=Go(i.root,1,null,{dist:1.6,side:.5,yOff:.05});let e=zu();Wr[xn.id]=Go(e.root,2.35,null,{dist:3.2,yOff:.1}),Wr.warden=Go(zs[0].view.root,1.74,null,{dist:1})}catch(i){console.warn("portraits",i)}Bs(),ks(),qr(),bn="create",Se("#loading").style.display="none",Se("#creator").style.display="block",window.__ready=!0,Cc&&(ke.name=ke.name||"Tester",Se("#cc-name").value=ke.name,qr(),Se("#cc-enter").click())});Se("#cc-enter").onclick=()=>{if(qr()){ut.resume();try{localStorage.setItem(_m,JSON.stringify(ke))}catch{}Se("#creator").style.display="none",Se("#portal").style.display="grid",Se("#portal-name").textContent=ke.name,setTimeout(()=>{Ab(),kt=ko(ke,{shieldModel:ad,bodies:Ni}),Mn.add(kt.root),Se("#pname").textContent=ke.name,Wr.player=Go(kt.root,kt.height*.955,Se("#pport"),{dist:1.05}),bn="play",od=performance.now(),Se("#hud").style.display="block",Pm(),setTimeout(()=>{Se("#portal").classList.add("out"),setTimeout(()=>{Se("#portal").style.display="none"},900)},300),Ui(vt.name,"#f6d27a",2.4),setTimeout(()=>ps("start",vn?"Use the stick to walk. Find <b>Warden Brannoc</b> (the gold <b>!</b>) in the village square.":"<b>W A S D</b> to walk. Find <b>Warden Brannoc</b> (the gold <b>!</b>) in the village square and press <b>E</b> to talk.",8),2400)},Cc?50:900)}};Se("#again").onclick=()=>{Se("#done").style.display="none"};Se("#newchar").onclick=()=>{location.reload()}});var $b=(()=>{try{let i=document.createElement("canvas");return!!(i.getContext("webgl2")||i.getContext("webgl"))}catch{return!1}})();$b?Promise.resolve().then(()=>(Fm(),Yb)):document.querySelector("#loading p").textContent="This game needs 3D graphics (WebGL). Try another browser, or turn on hardware acceleration in this one.";})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
