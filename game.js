(()=>{var At=(i,e)=>()=>(i&&(e=i(i=0)),e);function Dn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]).toLowerCase()}function Ht(i,e,t){return Math.max(e,Math.min(t,i))}function Vh(i,e){return(i%e+e)%e}function x0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function _0(i,e,t){return i!==e?(t-i)/(e-i):0}function lo(i,e,t){return(1-t)*i+t*e}function v0(i,e,t,n){return lo(i,e,1-Math.exp(-t*n))}function M0(i,e=1){return e-Math.abs(Vh(i,e*2)-e)}function b0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function w0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function E0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function S0(i,e){return i+Math.random()*(e-i)}function T0(i){return i*(.5-Math.random())}function A0(i){i!==void 0&&(xd=i);let e=xd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function R0(i){return i*co}function C0(i){return i*Mr}function I0(i){return(i&i-1)===0&&i!==0}function P0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function L0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function D0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function mt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function Zf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function go(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function U0(){let i=go("canvas");return i.style.display="block",i}function ro(i){i in _d||(_d[i]=!0,console.warn(i))}function N0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function O0(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function F0(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Rc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ql.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Ic(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ys.fromArray(i,r);let a=s.x*Math.abs(ys.x)+s.y*Math.abs(ys.y)+s.z*Math.abs(ys.z),c=e.dot(ys),l=t.dot(ys),h=n.dot(ys);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}function Vc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function Z0(i,e,t,n,s,r,o,a){let c;if(e.side===fn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===si,a),c===null)return null;ea.copy(a),ea.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ea);return l<t.near||l>t.far?null:{distance:l,point:ea.clone(),object:i}}function ta(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Ko),i.getVertexPosition(c,Jo),i.getVertexPosition(l,jo);let h=Z0(i,e,t,n,Ko,Jo,jo,Od);if(h){let u=new P;qi.getBarycoord(Od,Ko,Jo,jo,u),s&&(h.uv=qi.getInterpolatedAttribute(s,a,c,l,u,new ge)),r&&(h.uv1=qi.getInterpolatedAttribute(r,a,c,l,u,new ge)),o&&(h.normal=qi.getInterpolatedAttribute(o,a,c,l,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new P,materialIndex:0};qi.getNormal(Ko,Jo,jo,d.normal),h.face=d,h.barycoord=u}return h}function br(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function sn(i){let e={};for(let t=0;t<i.length;t++){let n=br(i[t]);for(let s in n)e[s]=n[s]}return e}function K0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Jf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}function jf(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ng(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],y=u[f];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++d,u[d]=y)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let y=u[f];i.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}function Fx(i,e,t,n,s,r,o){let a=new Se(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(_){let b=_.isScene===!0?_.background:null;return b&&b.isTexture&&(b=(_.backgroundBlurriness>0?t:e).get(b)),b}function y(_){let b=!1,v=m(_);v===null?p(a,c):v&&v.isColor&&(p(v,1),b=!0);let O=i.xr.getEnvironmentBlendMode();O==="additive"?n.buffers.color.setClear(0,0,0,1,o):O==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,b){let v=m(b);v&&(v.isCubeTexture||v.mapping===Qa)?(h===void 0&&(h=new $e(new je(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:br(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(O,I,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),vs.copy(b.backgroundRotation),vs.x*=-1,vs.y*=-1,vs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ox.makeRotationFromEuler(vs)),h.material.toneMapped=rt.getTransfer(v.colorSpace)!==_t,(u!==v||d!==v.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new $e(new qt(2,2),new mn({name:"BackgroundMaterial",uniforms:br(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=rt.getTransfer(v.colorSpace)!==_t,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,b){_.getRGB(ia,Jf(i)),n.buffers.color.setClear(ia.r,ia.g,ia.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(_,b=1){a.set(_),c=b,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:y,addToRenderList:g}}function Bx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(w,N,F,z,K){let j=!1,J=u(z,F,N);r!==J&&(r=J,l(r.object)),j=f(w,z,F,K),j&&m(w,z,F,K),K!==null&&e.update(K,i.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,v(w,N,F,z),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function u(w,N,F){let z=F.wireframe===!0,K=n[w.id];K===void 0&&(K={},n[w.id]=K);let j=K[N.id];j===void 0&&(j={},K[N.id]=j);let J=j[z];return J===void 0&&(J=d(c()),j[z]=J),J}function d(w){let N=[],F=[],z=[];for(let K=0;K<t;K++)N[K]=0,F[K]=0,z[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:F,attributeDivisors:z,object:w,attributes:{},index:null}}function f(w,N,F,z){let K=r.attributes,j=N.attributes,J=0,ae=F.getAttributes();for(let W in ae)if(ae[W].location>=0){let M=K[W],C=j[W];if(C===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(C=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(C=w.instanceColor)),M===void 0||M.attribute!==C||C&&M.data!==C.data)return!0;J++}return r.attributesNum!==J||r.index!==z}function m(w,N,F,z){let K={},j=N.attributes,J=0,ae=F.getAttributes();for(let W in ae)if(ae[W].location>=0){let M=j[W];M===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(M=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(M=w.instanceColor));let C={};C.attribute=M,M&&M.data&&(C.data=M.data),K[W]=C,J++}r.attributes=K,r.attributesNum=J,r.index=z}function y(){let w=r.newAttributes;for(let N=0,F=w.length;N<F;N++)w[N]=0}function g(w){p(w,0)}function p(w,N){let F=r.newAttributes,z=r.enabledAttributes,K=r.attributeDivisors;F[w]=1,z[w]===0&&(i.enableVertexAttribArray(w),z[w]=1),K[w]!==N&&(i.vertexAttribDivisor(w,N),K[w]=N)}function _(){let w=r.newAttributes,N=r.enabledAttributes;for(let F=0,z=N.length;F<z;F++)N[F]!==w[F]&&(i.disableVertexAttribArray(F),N[F]=0)}function b(w,N,F,z,K,j,J){J===!0?i.vertexAttribIPointer(w,N,F,K,j):i.vertexAttribPointer(w,N,F,z,K,j)}function v(w,N,F,z){y();let K=z.attributes,j=F.getAttributes(),J=N.defaultAttributeValues;for(let ae in j){let W=j[ae];if(W.location>=0){let x=K[ae];if(x===void 0&&(ae==="instanceMatrix"&&w.instanceMatrix&&(x=w.instanceMatrix),ae==="instanceColor"&&w.instanceColor&&(x=w.instanceColor)),x!==void 0){let M=x.normalized,C=x.itemSize,V=e.get(x);if(V===void 0)continue;let ce=V.buffer,G=V.type,Y=V.bytesPerElement,se=G===i.INT||G===i.UNSIGNED_INT||x.gpuType===Nh;if(x.isInterleavedBufferAttribute){let te=x.data,_e=te.stride,Te=x.offset;if(te.isInstancedInterleavedBuffer){for(let we=0;we<W.locationSize;we++)p(W.location+we,te.meshPerAttribute);w.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let we=0;we<W.locationSize;we++)g(W.location+we);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let we=0;we<W.locationSize;we++)b(W.location+we,C/W.locationSize,G,M,_e*Y,(Te+C/W.locationSize*we)*Y,se)}else{if(x.isInstancedBufferAttribute){for(let te=0;te<W.locationSize;te++)p(W.location+te,x.meshPerAttribute);w.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=x.meshPerAttribute*x.count)}else for(let te=0;te<W.locationSize;te++)g(W.location+te);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let te=0;te<W.locationSize;te++)b(W.location+te,C/W.locationSize,G,M,C*Y,C/W.locationSize*te*Y,se)}}else if(J!==void 0){let M=J[ae];if(M!==void 0)switch(M.length){case 2:i.vertexAttrib2fv(W.location,M);break;case 3:i.vertexAttrib3fv(W.location,M);break;case 4:i.vertexAttrib4fv(W.location,M);break;default:i.vertexAttrib1fv(W.location,M)}}}}_()}function O(){U();for(let w in n){let N=n[w];for(let F in N){let z=N[F];for(let K in z)h(z[K].object),delete z[K];delete N[F]}delete n[w]}}function I(w){if(n[w.id]===void 0)return;let N=n[w.id];for(let F in N){let z=N[F];for(let K in z)h(z[K].object),delete z[K];delete N[F]}delete n[w.id]}function D(w){for(let N in n){let F=n[N];if(F[w.id]===void 0)continue;let z=F[w.id];for(let K in z)h(z[K].object),delete z[K];delete F[w.id]}}function U(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:E,dispose:O,releaseStatesOfGeometry:I,releaseStatesOfProgram:D,initAttributes:y,enableAttribute:g,disableUnusedAttributes:_}}function kx(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let y=0;y<u;y++)m+=h[y]*d[y];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Hx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(D){return!(D!==Ln&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){let U=D===Po&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==Si&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==Yn&&!U)}function c(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=m>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:O,maxSamples:I}}function zx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Mi,a=new Ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let _=r?0:n,b=_*4,v=p.clippingState||null;c.value=v,v=h(m,d,b,f);for(let O=0;O!==b;++O)v[O]=t[O];p.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=c.value,m!==!0||g===null){let p=f+y*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,v=f;b!==y;++b,v+=4)o.copy(u[b]).applyMatrix4(_,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function Gx(i){let e=new WeakMap;function t(o,a){return a===yl?o.mapping=mr:a===xl&&(o.mapping=gr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===yl||a===xl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Kl(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}function Vx(i){let e=[],t=[],n=[],s=i,r=i-cr+1+kd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-cr?c=kd[o-i+cr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,y=3,g=2,p=1,_=new Float32Array(y*m*f),b=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let I=0;I<f;I++){let D=I%3*2/3-1,U=I>2?0:-1,E=[D,U,0,D+2/3,U,0,D+2/3,U+1,0,D,U,0,D+2/3,U+1,0,D,U+1,0];_.set(E,y*m*I),b.set(d,g*m*I);let w=[I,I,I,I,I,I];v.set(w,p*m*I)}let O=new Dt;O.setAttribute("position",new gt(_,y)),O.setAttribute("uv",new gt(b,g)),O.setAttribute("faceIndex",new gt(v,p)),e.push(O),s>cr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Gd(i,e,t){let n=new Ti(i,e,t);return n.texture.mapping=Qa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Wx(i,e,t){let n=new Float32Array(Es),s=new P(0,1,0);return new mn({name:"SphericalGaussianBlur",defines:{n:Es,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wh(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Vd(){return new mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wh(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Wd(){return new mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Wh(){return`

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
	`}function Xx(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===yl||c===xl,h=c===mr||c===gr;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Pa(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Pa(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function qx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ro("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Yx(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);for(let m in d.morphAttributes){let y=d.morphAttributes[m];for(let g=0,p=y.length;g<p;g++)e.remove(y[g])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let m in d)e.update(d[m],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let y=f[m];for(let g=0,p=y.length;g<p;g++)e.update(y[g],i.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,m=u.attributes.position,y=0;if(f!==null){let _=f.array;y=f.version;for(let b=0,v=_.length;b<v;b+=3){let O=_[b+0],I=_[b+1],D=_[b+2];d.push(O,I,I,D,D,O)}}else if(m!==void 0){let _=m.array;y=m.version;for(let b=0,v=_.length/3-1;b<v;b+=3){let O=b+0,I=b+1,D=b+2;d.push(O,I,I,D,D,O)}}else return;let g=new(Zf(d)?Ra:Aa)(d,1);g.version=y;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function $x(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function u(d,f,m,y){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],y[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,y,0,m);let p=0;for(let _=0;_<m;_++)p+=f[_]*y[_];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Zx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Kx(i,e,t){let n=new WeakMap,s=new ht;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let E=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),y===!0&&(b=3);let v=a.attributes.position.count*b,O=1;v>e.maxTextureSize&&(O=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let I=new Float32Array(v*O*4*u),D=new Ta(I,v,O,u);D.type=Yn,D.needsUpdate=!0;let U=b*4;for(let w=0;w<u;w++){let N=g[w],F=p[w],z=_[w],K=v*O*4*w;for(let j=0;j<N.count;j++){let J=j*U;f===!0&&(s.fromBufferAttribute(N,j),I[K+J+0]=s.x,I[K+J+1]=s.y,I[K+J+2]=s.z,I[K+J+3]=0),m===!0&&(s.fromBufferAttribute(F,j),I[K+J+4]=s.x,I[K+J+5]=s.y,I[K+J+6]=s.z,I[K+J+7]=0),y===!0&&(s.fromBufferAttribute(z,j),I[K+J+8]=s.x,I[K+J+9]=s.y,I[K+J+10]=s.z,I[K+J+11]=z.itemSize===4?s.w:1)}}d={count:u,texture:D,size:new ge(v,O)},n.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Jx(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}function Pr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=qd[s];if(r===void 0&&(r=new Float32Array(s),qd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function nc(i,e){let t=Yd[e];t===void 0&&(t=new Int32Array(e),Yd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function jx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2fv(this.addr,e),Gt(t,e)}}function e_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;i.uniform3fv(this.addr,e),Gt(t,e)}}function t_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4fv(this.addr,e),Gt(t,e)}}function n_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(zt(t,n))return;Kd.set(n),i.uniformMatrix2fv(this.addr,!1,Kd),Gt(t,n)}}function i_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(zt(t,n))return;Zd.set(n),i.uniformMatrix3fv(this.addr,!1,Zd),Gt(t,n)}}function s_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(zt(t,n))return;$d.set(n),i.uniformMatrix4fv(this.addr,!1,$d),Gt(t,n)}}function r_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function o_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2iv(this.addr,e),Gt(t,e)}}function a_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3iv(this.addr,e),Gt(t,e)}}function c_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4iv(this.addr,e),Gt(t,e)}}function l_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function h_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2uiv(this.addr,e),Gt(t,e)}}function u_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3uiv(this.addr,e),Gt(t,e)}}function d_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4uiv(this.addr,e),Gt(t,e)}}function f_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Xd.compareFunction=$f,r=Xd):r=Qf,t.setTexture2D(e||r,s)}function p_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||tp,s)}function m_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||np,s)}function g_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ep,s)}function y_(i){switch(i){case 5126:return jx;case 35664:return Qx;case 35665:return e_;case 35666:return t_;case 35674:return n_;case 35675:return i_;case 35676:return s_;case 5124:case 35670:return r_;case 35667:case 35671:return o_;case 35668:case 35672:return a_;case 35669:case 35673:return c_;case 5125:return l_;case 36294:return h_;case 36295:return u_;case 36296:return d_;case 35678:case 36198:case 36298:case 36306:case 35682:return f_;case 35679:case 36299:case 36307:return p_;case 35680:case 36300:case 36308:case 36293:return m_;case 36289:case 36303:case 36311:case 36292:return g_}}function x_(i,e){i.uniform1fv(this.addr,e)}function __(i,e){let t=Pr(e,this.size,2);i.uniform2fv(this.addr,t)}function v_(i,e){let t=Pr(e,this.size,3);i.uniform3fv(this.addr,t)}function M_(i,e){let t=Pr(e,this.size,4);i.uniform4fv(this.addr,t)}function b_(i,e){let t=Pr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function w_(i,e){let t=Pr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function E_(i,e){let t=Pr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function S_(i,e){i.uniform1iv(this.addr,e)}function T_(i,e){i.uniform2iv(this.addr,e)}function A_(i,e){i.uniform3iv(this.addr,e)}function R_(i,e){i.uniform4iv(this.addr,e)}function C_(i,e){i.uniform1uiv(this.addr,e)}function I_(i,e){i.uniform2uiv(this.addr,e)}function P_(i,e){i.uniform3uiv(this.addr,e)}function L_(i,e){i.uniform4uiv(this.addr,e)}function D_(i,e,t){let n=this.cache,s=e.length,r=nc(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Qf,r[o])}function U_(i,e,t){let n=this.cache,s=e.length,r=nc(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||tp,r[o])}function N_(i,e,t){let n=this.cache,s=e.length,r=nc(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||np,r[o])}function O_(i,e,t){let n=this.cache,s=e.length,r=nc(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ep,r[o])}function F_(i){switch(i){case 5126:return x_;case 35664:return __;case 35665:return v_;case 35666:return M_;case 35674:return b_;case 35675:return w_;case 35676:return E_;case 5124:case 35670:return S_;case 35667:case 35671:return T_;case 35668:case 35672:return A_;case 35669:case 35673:return R_;case 5125:return C_;case 36294:return I_;case 36295:return P_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return D_;case 35679:case 36299:case 36307:return U_;case 35680:case 36300:case 36308:case 36293:return N_;case 36289:case 36303:case 36311:case 36292:return O_}}function Jd(i,e){i.seq.push(e),i.map[e.id]=e}function B_(i,e,t){let n=i.name,s=n.length;for(jc.lastIndex=0;;){let r=jc.exec(n),o=jc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Jd(t,l===void 0?new Jl(a,i,e):new jl(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Ql(a),Jd(t,u)),t=u}}}function jd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function z_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function G_(i){rt._getMatrix(Qd,rt.workingColorSpace,i);let e=`mat3( ${Qd.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(i)){case tc:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ef(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+z_(i.getShaderSource(e),o)}else return s}function V_(i,e){let t=G_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function W_(i,e){let t;switch(e){case e0:t="Linear";break;case t0:t="Reinhard";break;case n0:t="Cineon";break;case Dh:t="ACESFilmic";break;case s0:t="AgX";break;case r0:t="Neutral";break;case i0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function X_(){rt.getLuminanceCoefficients(ra);let i=ra.x.toFixed(4),e=ra.y.toFixed(4),t=ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function Y_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function oo(i){return i!==""}function tf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function nf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function eh(i){return i.replace(Z_,J_)}function J_(i,e){let t=tt[e];if(t===void 0){let n=K_.get(e);if(n!==void 0)t=tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return eh(t)}function sf(i){return i.replace(j_,Q_)}function Q_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function ev(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Of?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ph?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===vi&&(e="SHADOWMAP_TYPE_VSM"),e}function tv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case mr:case gr:e="ENVMAP_TYPE_CUBE";break;case Qa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function nv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case gr:e="ENVMAP_MODE_REFRACTION";break}return e}function iv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Lh:e="ENVMAP_BLENDING_MULTIPLY";break;case jm:e="ENVMAP_BLENDING_MIX";break;case Qm:e="ENVMAP_BLENDING_ADD";break}return e}function sv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function rv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=ev(t),l=tv(t),h=nv(t),u=iv(t),d=sv(t),f=q_(t),m=Y_(r),y=s.createProgram(),g,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(oo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(oo).join(`
`),p.length>0&&(p+=`
`)):(g=[rf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),p=[rf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zi?"#define TONE_MAPPING":"",t.toneMapping!==Zi?tt.tonemapping_pars_fragment:"",t.toneMapping!==Zi?W_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,V_("linearToOutputTexel",t.outputColorSpace),X_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oo).join(`
`)),o=eh(o),o=tf(o,t),o=nf(o,t),a=eh(a),a=tf(a,t),a=nf(a,t),o=sf(o),a=sf(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===yd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=_+g+o,v=_+p+a,O=jd(s,s.VERTEX_SHADER,b),I=jd(s,s.FRAGMENT_SHADER,v);s.attachShader(y,O),s.attachShader(y,I),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function D(N){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(y).trim(),z=s.getShaderInfoLog(O).trim(),K=s.getShaderInfoLog(I).trim(),j=!0,J=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,O,I);else{let ae=ef(s,O,"vertex"),W=ef(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+F+`
`+ae+`
`+W)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(z===""||K==="")&&(J=!1);J&&(N.diagnostics={runnable:j,programLog:F,vertexShader:{log:z,prefix:g},fragmentShader:{log:K,prefix:p}})}s.deleteShader(O),s.deleteShader(I),U=new fr(s,y),E=$_(s,y)}let U;this.getUniforms=function(){return U===void 0&&D(this),U};let E;this.getAttributes=function(){return E===void 0&&D(this),E};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(y,k_)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=H_++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=O,this.fragmentShader=I,this}function av(i,e,t,n,s,r,o){let a=new yo,c=new th,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(E){return l.add(E),E===0?"uv":`uv${E}`}function g(E,w,N,F,z){let K=F.fog,j=z.geometry,J=E.isMeshStandardMaterial?F.environment:null,ae=(E.isMeshStandardMaterial?t:e).get(E.envMap||J),W=ae&&ae.mapping===Qa?ae.image.height:null,x=m[E.type];E.precision!==null&&(f=s.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));let M=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,C=M!==void 0?M.length:0,V=0;j.morphAttributes.position!==void 0&&(V=1),j.morphAttributes.normal!==void 0&&(V=2),j.morphAttributes.color!==void 0&&(V=3);let ce,G,Y,se;if(x){let pt=ni[x];ce=pt.vertexShader,G=pt.fragmentShader}else ce=E.vertexShader,G=E.fragmentShader,c.update(E),Y=c.getVertexShaderID(E),se=c.getFragmentShaderID(E);let te=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),Te=z.isInstancedMesh===!0,we=z.isBatchedMesh===!0,Ye=!!E.map,ee=!!E.matcap,ue=!!ae,L=!!E.aoMap,Re=!!E.lightMap,xe=!!E.bumpMap,Ie=!!E.normalMap,be=!!E.displacementMap,Me=!!E.emissiveMap,Pe=!!E.metalnessMap,R=!!E.roughnessMap,S=E.anisotropy>0,T=E.clearcoat>0,X=E.dispersion>0,k=E.iridescence>0,B=E.sheen>0,Q=E.transmission>0,re=S&&!!E.anisotropyMap,H=T&&!!E.clearcoatMap,fe=T&&!!E.clearcoatNormalMap,ne=T&&!!E.clearcoatRoughnessMap,ye=k&&!!E.iridescenceMap,me=k&&!!E.iridescenceThicknessMap,he=B&&!!E.sheenColorMap,de=B&&!!E.sheenRoughnessMap,ke=!!E.specularMap,Xe=!!E.specularColorMap,xt=!!E.specularIntensityMap,q=Q&&!!E.transmissionMap,Le=Q&&!!E.thicknessMap,le=!!E.gradientMap,pe=!!E.alphaMap,Ne=E.alphaTest>0,De=!!E.alphaHash,Qe=!!E.extensions,Ut=Zi;E.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Ut=i.toneMapping);let $t={shaderID:x,shaderType:E.type,shaderName:E.name,vertexShader:ce,fragmentShader:G,defines:E.defines,customVertexShaderID:Y,customFragmentShaderID:se,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:we,batchingColor:we&&z._colorsTexture!==null,instancing:Te,instancingColor:Te&&z.instanceColor!==null,instancingMorph:Te&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Qt,alphaToCoverage:!!E.alphaToCoverage,map:Ye,matcap:ee,envMap:ue,envMapMode:ue&&ae.mapping,envMapCubeUVHeight:W,aoMap:L,lightMap:Re,bumpMap:xe,normalMap:Ie,displacementMap:d&&be,emissiveMap:Me,normalMapObjectSpace:Ie&&E.normalMapType===h0,normalMapTangentSpace:Ie&&E.normalMapType===Gh,metalnessMap:Pe,roughnessMap:R,anisotropy:S,anisotropyMap:re,clearcoat:T,clearcoatMap:H,clearcoatNormalMap:fe,clearcoatRoughnessMap:ne,dispersion:X,iridescence:k,iridescenceMap:ye,iridescenceThicknessMap:me,sheen:B,sheenColorMap:he,sheenRoughnessMap:de,specularMap:ke,specularColorMap:Xe,specularIntensityMap:xt,transmission:Q,transmissionMap:q,thicknessMap:Le,gradientMap:le,opaque:E.transparent===!1&&E.blending===hr&&E.alphaToCoverage===!1,alphaMap:pe,alphaTest:Ne,alphaHash:De,combine:E.combine,mapUv:Ye&&y(E.map.channel),aoMapUv:L&&y(E.aoMap.channel),lightMapUv:Re&&y(E.lightMap.channel),bumpMapUv:xe&&y(E.bumpMap.channel),normalMapUv:Ie&&y(E.normalMap.channel),displacementMapUv:be&&y(E.displacementMap.channel),emissiveMapUv:Me&&y(E.emissiveMap.channel),metalnessMapUv:Pe&&y(E.metalnessMap.channel),roughnessMapUv:R&&y(E.roughnessMap.channel),anisotropyMapUv:re&&y(E.anisotropyMap.channel),clearcoatMapUv:H&&y(E.clearcoatMap.channel),clearcoatNormalMapUv:fe&&y(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&y(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&y(E.iridescenceMap.channel),iridescenceThicknessMapUv:me&&y(E.iridescenceThicknessMap.channel),sheenColorMapUv:he&&y(E.sheenColorMap.channel),sheenRoughnessMapUv:de&&y(E.sheenRoughnessMap.channel),specularMapUv:ke&&y(E.specularMap.channel),specularColorMapUv:Xe&&y(E.specularColorMap.channel),specularIntensityMapUv:xt&&y(E.specularIntensityMap.channel),transmissionMapUv:q&&y(E.transmissionMap.channel),thicknessMapUv:Le&&y(E.thicknessMap.channel),alphaMapUv:pe&&y(E.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Ie||S),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!j.attributes.uv&&(Ye||pe),fog:!!K,useFog:E.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:_e,skinning:z.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:C,morphTextureStride:V,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ut,decodeVideoTexture:Ye&&E.map.isVideoTexture===!0&&rt.getTransfer(E.map.colorSpace)===_t,decodeVideoTextureEmissive:Me&&E.emissiveMap.isVideoTexture===!0&&rt.getTransfer(E.emissiveMap.colorSpace)===_t,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Rt,flipSided:E.side===fn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Qe&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&E.extensions.multiDraw===!0||we)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return $t.vertexUv1s=l.has(1),$t.vertexUv2s=l.has(2),$t.vertexUv3s=l.has(3),l.clear(),$t}function p(E){let w=[];if(E.shaderID?w.push(E.shaderID):(w.push(E.customVertexShaderID),w.push(E.customFragmentShaderID)),E.defines!==void 0)for(let N in E.defines)w.push(N),w.push(E.defines[N]);return E.isRawShaderMaterial===!1&&(_(w,E),b(w,E),w.push(i.outputColorSpace)),w.push(E.customProgramCacheKey),w.join()}function _(E,w){E.push(w.precision),E.push(w.outputColorSpace),E.push(w.envMapMode),E.push(w.envMapCubeUVHeight),E.push(w.mapUv),E.push(w.alphaMapUv),E.push(w.lightMapUv),E.push(w.aoMapUv),E.push(w.bumpMapUv),E.push(w.normalMapUv),E.push(w.displacementMapUv),E.push(w.emissiveMapUv),E.push(w.metalnessMapUv),E.push(w.roughnessMapUv),E.push(w.anisotropyMapUv),E.push(w.clearcoatMapUv),E.push(w.clearcoatNormalMapUv),E.push(w.clearcoatRoughnessMapUv),E.push(w.iridescenceMapUv),E.push(w.iridescenceThicknessMapUv),E.push(w.sheenColorMapUv),E.push(w.sheenRoughnessMapUv),E.push(w.specularMapUv),E.push(w.specularColorMapUv),E.push(w.specularIntensityMapUv),E.push(w.transmissionMapUv),E.push(w.thicknessMapUv),E.push(w.combine),E.push(w.fogExp2),E.push(w.sizeAttenuation),E.push(w.morphTargetsCount),E.push(w.morphAttributeCount),E.push(w.numDirLights),E.push(w.numPointLights),E.push(w.numSpotLights),E.push(w.numSpotLightMaps),E.push(w.numHemiLights),E.push(w.numRectAreaLights),E.push(w.numDirLightShadows),E.push(w.numPointLightShadows),E.push(w.numSpotLightShadows),E.push(w.numSpotLightShadowsWithMaps),E.push(w.numLightProbes),E.push(w.shadowMapType),E.push(w.toneMapping),E.push(w.numClippingPlanes),E.push(w.numClipIntersection),E.push(w.depthPacking)}function b(E,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),E.push(a.mask)}function v(E){let w=m[E.type],N;if(w){let F=ni[w];N=J0.clone(F.uniforms)}else N=E.uniforms;return N}function O(E,w){let N;for(let F=0,z=h.length;F<z;F++){let K=h[F];if(K.cacheKey===w){N=K,++N.usedTimes;break}}return N===void 0&&(N=new rv(i,w,E,r),h.push(N)),N}function I(E){if(--E.usedTimes===0){let w=h.indexOf(E);h[w]=h[h.length-1],h.pop(),E.destroy()}}function D(E){c.remove(E)}function U(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:O,releaseProgram:I,releaseShaderCache:D,programs:h,dispose:U}}function cv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function lv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function of(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function af(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,m,y,g){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:y,group:g},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=y,p.group=g),e++,p}function a(u,d,f,m,y,g){let p=o(u,d,f,m,y,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,m,y,g){let p=o(u,d,f,m,y,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||lv),n.length>1&&n.sort(d||of),s.length>1&&s.sort(d||of)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function hv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new af,i.set(n,[o])):s>=r.length?(o=new af,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function uv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Se};break;case"SpotLight":t={position:new P,direction:new P,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":t={color:new Se,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function dv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function pv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function mv(i){let e=new uv,t=dv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let s=new P,r=new Ve,o=new Ve;function a(l){let h=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,m=0,y=0,g=0,p=0,_=0,b=0,v=0,O=0,I=0,D=0;l.sort(pv);for(let E=0,w=l.length;E<w;E++){let N=l[E],F=N.color,z=N.intensity,K=N.distance,j=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)h+=F.r*z,u+=F.g*z,d+=F.b*z;else if(N.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(N.sh.coefficients[J],z);D++}else if(N.isDirectionalLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ae=N.shadow,W=t.get(N);W.shadowIntensity=ae.intensity,W.shadowBias=ae.bias,W.shadowNormalBias=ae.normalBias,W.shadowRadius=ae.radius,W.shadowMapSize=ae.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=j,n.directionalShadowMatrix[f]=N.shadow.matrix,_++}n.directional[f]=J,f++}else if(N.isSpotLight){let J=e.get(N);J.position.setFromMatrixPosition(N.matrixWorld),J.color.copy(F).multiplyScalar(z),J.distance=K,J.coneCos=Math.cos(N.angle),J.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),J.decay=N.decay,n.spot[y]=J;let ae=N.shadow;if(N.map&&(n.spotLightMap[O]=N.map,O++,ae.updateMatrices(N),N.castShadow&&I++),n.spotLightMatrix[y]=ae.matrix,N.castShadow){let W=t.get(N);W.shadowIntensity=ae.intensity,W.shadowBias=ae.bias,W.shadowNormalBias=ae.normalBias,W.shadowRadius=ae.radius,W.shadowMapSize=ae.mapSize,n.spotShadow[y]=W,n.spotShadowMap[y]=j,v++}y++}else if(N.isRectAreaLight){let J=e.get(N);J.color.copy(F).multiplyScalar(z),J.halfWidth.set(N.width*.5,0,0),J.halfHeight.set(0,N.height*.5,0),n.rectArea[g]=J,g++}else if(N.isPointLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),J.distance=N.distance,J.decay=N.decay,N.castShadow){let ae=N.shadow,W=t.get(N);W.shadowIntensity=ae.intensity,W.shadowBias=ae.bias,W.shadowNormalBias=ae.normalBias,W.shadowRadius=ae.radius,W.shadowMapSize=ae.mapSize,W.shadowCameraNear=ae.camera.near,W.shadowCameraFar=ae.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=j,n.pointShadowMatrix[m]=N.shadow.matrix,b++}n.point[m]=J,m++}else if(N.isHemisphereLight){let J=e.get(N);J.skyColor.copy(N.color).multiplyScalar(z),J.groundColor.copy(N.groundColor).multiplyScalar(z),n.hemi[p]=J,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let U=n.hash;(U.directionalLength!==f||U.pointLength!==m||U.spotLength!==y||U.rectAreaLength!==g||U.hemiLength!==p||U.numDirectionalShadows!==_||U.numPointShadows!==b||U.numSpotShadows!==v||U.numSpotMaps!==O||U.numLightProbes!==D)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+O-I,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=D,U.directionalLength=f,U.pointLength=m,U.spotLength=y,U.rectAreaLength=g,U.hemiLength=p,U.numDirectionalShadows=_,U.numPointShadows=b,U.numSpotShadows=v,U.numSpotMaps=O,U.numLightProbes=D,n.version=fv++)}function c(l,h){let u=0,d=0,f=0,m=0,y=0,g=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let b=l[p];if(b.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(b.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(b.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(b.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let v=n.hemi[y];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(g),y++}}}return{setup:a,setupView:c,state:n}}function cf(i){let e=new mv(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function gv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new cf(i),e.set(s,[a])):r>=o.length?(a=new cf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function _v(i,e,t){let n=new xo,s=new ge,r=new ge,o=new ht,a=new ih({depthPacking:l0}),c=new sh,l={},h=t.maxTextureSize,u={[si]:fn,[fn]:si,[Rt]:Rt},d=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:yv,fragmentShader:xv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Dt;m.setAttribute("position",new gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new $e(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Of;let p=this.type;this.render=function(I,D,U){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||I.length===0)return;let E=i.getRenderTarget(),w=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),F=i.state;F.setBlending($i),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let z=p!==vi&&this.type===vi,K=p===vi&&this.type!==vi;for(let j=0,J=I.length;j<J;j++){let ae=I[j],W=ae.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",ae,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let x=W.getFrameExtents();if(s.multiply(x),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/x.x),s.x=r.x*x.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/x.y),s.y=r.y*x.y,W.mapSize.y=r.y)),W.map===null||z===!0||K===!0){let C=this.type!==vi?{minFilter:Jt,magFilter:Jt}:{};W.map!==null&&W.map.dispose(),W.map=new Ti(s.x,s.y,C),W.map.texture.name=ae.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let M=W.getViewportCount();for(let C=0;C<M;C++){let V=W.getViewport(C);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),F.viewport(o),W.updateMatrices(ae,C),n=W.getFrustum(),v(D,U,W.camera,ae,this.type)}W.isPointLightShadow!==!0&&this.type===vi&&_(W,U),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(E,w,N)};function _(I,D){let U=e.update(y);d.defines.VSM_SAMPLES!==I.blurSamples&&(d.defines.VSM_SAMPLES=I.blurSamples,f.defines.VSM_SAMPLES=I.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Ti(s.x,s.y)),d.uniforms.shadow_pass.value=I.map.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(D,null,U,d,y,null),f.uniforms.shadow_pass.value=I.mapPass.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(D,null,U,f,y,null)}function b(I,D,U,E){let w=null,N=U.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(N!==void 0)w=N;else if(w=U.isPointLight===!0?c:a,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){let F=w.uuid,z=D.uuid,K=l[F];K===void 0&&(K={},l[F]=K);let j=K[z];j===void 0&&(j=w.clone(),K[z]=j,D.addEventListener("dispose",O)),w=j}if(w.visible=D.visible,w.wireframe=D.wireframe,E===vi?w.side=D.shadowSide!==null?D.shadowSide:D.side:w.side=D.shadowSide!==null?D.shadowSide:u[D.side],w.alphaMap=D.alphaMap,w.alphaTest=D.alphaTest,w.map=D.map,w.clipShadows=D.clipShadows,w.clippingPlanes=D.clippingPlanes,w.clipIntersection=D.clipIntersection,w.displacementMap=D.displacementMap,w.displacementScale=D.displacementScale,w.displacementBias=D.displacementBias,w.wireframeLinewidth=D.wireframeLinewidth,w.linewidth=D.linewidth,U.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let F=i.properties.get(w);F.light=U}return w}function v(I,D,U,E,w){if(I.visible===!1)return;if(I.layers.test(D.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&w===vi)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,I.matrixWorld);let z=e.update(I),K=I.material;if(Array.isArray(K)){let j=z.groups;for(let J=0,ae=j.length;J<ae;J++){let W=j[J],x=K[W.materialIndex];if(x&&x.visible){let M=b(I,x,E,w);I.onBeforeShadow(i,I,D,U,z,M,W),i.renderBufferDirect(U,null,z,M,I,W),I.onAfterShadow(i,I,D,U,z,M,W)}}}else if(K.visible){let j=b(I,K,E,w);I.onBeforeShadow(i,I,D,U,z,j,null),i.renderBufferDirect(U,null,z,j,I,null),I.onAfterShadow(i,I,D,U,z,j,null)}}let F=I.children;for(let z=0,K=F.length;z<K;z++)v(F[z],D,U,E,w)}function O(I){I.target.removeEventListener("dispose",O);for(let U in l){let E=l[U],w=I.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}function Mv(i,e){function t(){let q=!1,Le=new ht,le=null,pe=new ht(0,0,0,0);return{setMask:function(Ne){le!==Ne&&!q&&(i.colorMask(Ne,Ne,Ne,Ne),le=Ne)},setLocked:function(Ne){q=Ne},setClear:function(Ne,De,Qe,Ut,$t){$t===!0&&(Ne*=Ut,De*=Ut,Qe*=Ut),Le.set(Ne,De,Qe,Ut),pe.equals(Le)===!1&&(i.clearColor(Ne,De,Qe,Ut),pe.copy(Le))},reset:function(){q=!1,le=null,pe.set(-1,0,0,0)}}}function n(){let q=!1,Le=!1,le=null,pe=null,Ne=null;return{setReversed:function(De){if(Le!==De){let Qe=e.get("EXT_clip_control");Le?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT);let Ut=Ne;Ne=null,this.setClear(Ut)}Le=De},getReversed:function(){return Le},setTest:function(De){De?te(i.DEPTH_TEST):_e(i.DEPTH_TEST)},setMask:function(De){le!==De&&!q&&(i.depthMask(De),le=De)},setFunc:function(De){if(Le&&(De=vv[De]),pe!==De){switch(De){case hl:i.depthFunc(i.NEVER);break;case ul:i.depthFunc(i.ALWAYS);break;case dl:i.depthFunc(i.LESS);break;case pr:i.depthFunc(i.LEQUAL);break;case fl:i.depthFunc(i.EQUAL);break;case pl:i.depthFunc(i.GEQUAL);break;case ml:i.depthFunc(i.GREATER);break;case gl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=De}},setLocked:function(De){q=De},setClear:function(De){Ne!==De&&(Le&&(De=1-De),i.clearDepth(De),Ne=De)},reset:function(){q=!1,le=null,pe=null,Ne=null,Le=!1}}}function s(){let q=!1,Le=null,le=null,pe=null,Ne=null,De=null,Qe=null,Ut=null,$t=null;return{setTest:function(pt){q||(pt?te(i.STENCIL_TEST):_e(i.STENCIL_TEST))},setMask:function(pt){Le!==pt&&!q&&(i.stencilMask(pt),Le=pt)},setFunc:function(pt,zn,di){(le!==pt||pe!==zn||Ne!==di)&&(i.stencilFunc(pt,zn,di),le=pt,pe=zn,Ne=di)},setOp:function(pt,zn,di){(De!==pt||Qe!==zn||Ut!==di)&&(i.stencilOp(pt,zn,di),De=pt,Qe=zn,Ut=di)},setLocked:function(pt){q=pt},setClear:function(pt){$t!==pt&&(i.clearStencil(pt),$t=pt)},reset:function(){q=!1,Le=null,le=null,pe=null,Ne=null,De=null,Qe=null,Ut=null,$t=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,y=!1,g=null,p=null,_=null,b=null,v=null,O=null,I=null,D=new Se(0,0,0),U=0,E=!1,w=null,N=null,F=null,z=null,K=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,ae=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(W)[1]),J=ae>=1):W.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),J=ae>=2);let x=null,M={},C=i.getParameter(i.SCISSOR_BOX),V=i.getParameter(i.VIEWPORT),ce=new ht().fromArray(C),G=new ht().fromArray(V);function Y(q,Le,le,pe){let Ne=new Uint8Array(4),De=i.createTexture();i.bindTexture(q,De),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qe=0;Qe<le;Qe++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(Le,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,Ne):i.texImage2D(Le+Qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ne);return De}let se={};se[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),se[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),se[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(i.DEPTH_TEST),o.setFunc(pr),xe(!1),Ie(cd),te(i.CULL_FACE),L($i);function te(q){h[q]!==!0&&(i.enable(q),h[q]=!0)}function _e(q){h[q]!==!1&&(i.disable(q),h[q]=!1)}function Te(q,Le){return u[q]!==Le?(i.bindFramebuffer(q,Le),u[q]=Le,q===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Le),q===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Le),!0):!1}function we(q,Le){let le=f,pe=!1;if(q){le=d.get(Le),le===void 0&&(le=[],d.set(Le,le));let Ne=q.textures;if(le.length!==Ne.length||le[0]!==i.COLOR_ATTACHMENT0){for(let De=0,Qe=Ne.length;De<Qe;De++)le[De]=i.COLOR_ATTACHMENT0+De;le.length=Ne.length,pe=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,pe=!0);pe&&i.drawBuffers(le)}function Ye(q){return m!==q?(i.useProgram(q),m=q,!0):!1}let ee={[ws]:i.FUNC_ADD,[Nm]:i.FUNC_SUBTRACT,[Om]:i.FUNC_REVERSE_SUBTRACT};ee[Fm]=i.MIN,ee[Bm]=i.MAX;let ue={[km]:i.ZERO,[Hm]:i.ONE,[zm]:i.SRC_COLOR,[cl]:i.SRC_ALPHA,[Ym]:i.SRC_ALPHA_SATURATE,[Xm]:i.DST_COLOR,[Vm]:i.DST_ALPHA,[Gm]:i.ONE_MINUS_SRC_COLOR,[ll]:i.ONE_MINUS_SRC_ALPHA,[qm]:i.ONE_MINUS_DST_COLOR,[Wm]:i.ONE_MINUS_DST_ALPHA,[$m]:i.CONSTANT_COLOR,[Zm]:i.ONE_MINUS_CONSTANT_COLOR,[Km]:i.CONSTANT_ALPHA,[Jm]:i.ONE_MINUS_CONSTANT_ALPHA};function L(q,Le,le,pe,Ne,De,Qe,Ut,$t,pt){if(q===$i){y===!0&&(_e(i.BLEND),y=!1);return}if(y===!1&&(te(i.BLEND),y=!0),q!==Um){if(q!==g||pt!==E){if((p!==ws||v!==ws)&&(i.blendEquation(i.FUNC_ADD),p=ws,v=ws),pt)switch(q){case hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ld:i.blendFunc(i.ONE,i.ONE);break;case hd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ud:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ld:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case hd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ud:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}_=null,b=null,O=null,I=null,D.set(0,0,0),U=0,g=q,E=pt}return}Ne=Ne||Le,De=De||le,Qe=Qe||pe,(Le!==p||Ne!==v)&&(i.blendEquationSeparate(ee[Le],ee[Ne]),p=Le,v=Ne),(le!==_||pe!==b||De!==O||Qe!==I)&&(i.blendFuncSeparate(ue[le],ue[pe],ue[De],ue[Qe]),_=le,b=pe,O=De,I=Qe),(Ut.equals(D)===!1||$t!==U)&&(i.blendColor(Ut.r,Ut.g,Ut.b,$t),D.copy(Ut),U=$t),g=q,E=!1}function Re(q,Le){q.side===Rt?_e(i.CULL_FACE):te(i.CULL_FACE);let le=q.side===fn;Le&&(le=!le),xe(le),q.blending===hr&&q.transparent===!1?L($i):L(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);let pe=q.stencilWrite;a.setTest(pe),pe&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Me(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):_e(i.SAMPLE_ALPHA_TO_COVERAGE)}function xe(q){w!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),w=q)}function Ie(q){q!==Lm?(te(i.CULL_FACE),q!==N&&(q===cd?i.cullFace(i.BACK):q===Dm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_e(i.CULL_FACE),N=q}function be(q){q!==F&&(J&&i.lineWidth(q),F=q)}function Me(q,Le,le){q?(te(i.POLYGON_OFFSET_FILL),(z!==Le||K!==le)&&(i.polygonOffset(Le,le),z=Le,K=le)):_e(i.POLYGON_OFFSET_FILL)}function Pe(q){q?te(i.SCISSOR_TEST):_e(i.SCISSOR_TEST)}function R(q){q===void 0&&(q=i.TEXTURE0+j-1),x!==q&&(i.activeTexture(q),x=q)}function S(q,Le,le){le===void 0&&(x===null?le=i.TEXTURE0+j-1:le=x);let pe=M[le];pe===void 0&&(pe={type:void 0,texture:void 0},M[le]=pe),(pe.type!==q||pe.texture!==Le)&&(x!==le&&(i.activeTexture(le),x=le),i.bindTexture(q,Le||se[q]),pe.type=q,pe.texture=Le)}function T(){let q=M[x];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function X(){try{i.compressedTexImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function k(){try{i.compressedTexImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function B(){try{i.texSubImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Q(){try{i.texSubImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function re(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function H(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function fe(){try{i.texStorage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ne(){try{i.texStorage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ye(){try{i.texImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function me(){try{i.texImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function he(q){ce.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),ce.copy(q))}function de(q){G.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),G.copy(q))}function ke(q,Le){let le=l.get(Le);le===void 0&&(le=new WeakMap,l.set(Le,le));let pe=le.get(q);pe===void 0&&(pe=i.getUniformBlockIndex(Le,q.name),le.set(q,pe))}function Xe(q,Le){let pe=l.get(Le).get(q);c.get(Le)!==pe&&(i.uniformBlockBinding(Le,pe,q.__bindingPointIndex),c.set(Le,pe))}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},x=null,M={},u={},d=new WeakMap,f=[],m=null,y=!1,g=null,p=null,_=null,b=null,v=null,O=null,I=null,D=new Se(0,0,0),U=0,E=!1,w=null,N=null,F=null,z=null,K=null,ce.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:te,disable:_e,bindFramebuffer:Te,drawBuffers:we,useProgram:Ye,setBlending:L,setMaterial:Re,setFlipSided:xe,setCullFace:Ie,setLineWidth:be,setPolygonOffset:Me,setScissorTest:Pe,activeTexture:R,bindTexture:S,unbindTexture:T,compressedTexImage2D:X,compressedTexImage3D:k,texImage2D:ye,texImage3D:me,updateUBOMapping:ke,uniformBlockBinding:Xe,texStorage2D:fe,texStorage3D:ne,texSubImage2D:B,texSubImage3D:Q,compressedTexSubImage2D:re,compressedTexSubImage3D:H,scissor:he,viewport:de,reset:xt}}function lf(i,e,t,n){let s=bv(n);switch(t){case zf:return i*e;case Vf:return i*e;case Wf:return i*e*2;case Bh:return i*e/s.components*s.byteLength;case kh:return i*e/s.components*s.byteLength;case Xf:return i*e*2/s.components*s.byteLength;case Hh:return i*e*2/s.components*s.byteLength;case Gf:return i*e*3/s.components*s.byteLength;case Ln:return i*e*4/s.components*s.byteLength;case zh:return i*e*4/s.components*s.byteLength;case _a:case va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ma:case ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vl:case bl:return Math.max(i,16)*Math.max(e,8)/4;case _l:case Ml:return Math.max(i,8)*Math.max(e,8)/2;case wl:case El:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wa:case Hl:case zl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case qf:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Vl:case Wl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bv(i){switch(i){case Si:case Bf:return{byteLength:1,components:1};case mo:case kf:case Po:return{byteLength:2,components:1};case Oh:case Fh:return{byteLength:2,components:4};case Ss:case Nh:case Yn:return{byteLength:4,components:1};case Hf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function wv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ge,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,S){return f?new OffscreenCanvas(R,S):go("canvas")}function y(R,S,T){let X=1,k=Pe(R);if((k.width>T||k.height>T)&&(X=T/Math.max(k.width,k.height)),X<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let B=Math.floor(X*k.width),Q=Math.floor(X*k.height);u===void 0&&(u=m(B,Q));let re=S?m(B,Q):u;return re.width=B,re.height=Q,re.getContext("2d").drawImage(R,0,0,B,Q),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+B+"x"+Q+")."),re}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(R,S,T,X,k=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let B=S;if(S===i.RED&&(T===i.FLOAT&&(B=i.R32F),T===i.HALF_FLOAT&&(B=i.R16F),T===i.UNSIGNED_BYTE&&(B=i.R8)),S===i.RED_INTEGER&&(T===i.UNSIGNED_BYTE&&(B=i.R8UI),T===i.UNSIGNED_SHORT&&(B=i.R16UI),T===i.UNSIGNED_INT&&(B=i.R32UI),T===i.BYTE&&(B=i.R8I),T===i.SHORT&&(B=i.R16I),T===i.INT&&(B=i.R32I)),S===i.RG&&(T===i.FLOAT&&(B=i.RG32F),T===i.HALF_FLOAT&&(B=i.RG16F),T===i.UNSIGNED_BYTE&&(B=i.RG8)),S===i.RG_INTEGER&&(T===i.UNSIGNED_BYTE&&(B=i.RG8UI),T===i.UNSIGNED_SHORT&&(B=i.RG16UI),T===i.UNSIGNED_INT&&(B=i.RG32UI),T===i.BYTE&&(B=i.RG8I),T===i.SHORT&&(B=i.RG16I),T===i.INT&&(B=i.RG32I)),S===i.RGB_INTEGER&&(T===i.UNSIGNED_BYTE&&(B=i.RGB8UI),T===i.UNSIGNED_SHORT&&(B=i.RGB16UI),T===i.UNSIGNED_INT&&(B=i.RGB32UI),T===i.BYTE&&(B=i.RGB8I),T===i.SHORT&&(B=i.RGB16I),T===i.INT&&(B=i.RGB32I)),S===i.RGBA_INTEGER&&(T===i.UNSIGNED_BYTE&&(B=i.RGBA8UI),T===i.UNSIGNED_SHORT&&(B=i.RGBA16UI),T===i.UNSIGNED_INT&&(B=i.RGBA32UI),T===i.BYTE&&(B=i.RGBA8I),T===i.SHORT&&(B=i.RGBA16I),T===i.INT&&(B=i.RGBA32I)),S===i.RGB&&T===i.UNSIGNED_INT_5_9_9_9_REV&&(B=i.RGB9_E5),S===i.RGBA){let Q=k?tc:rt.getTransfer(X);T===i.FLOAT&&(B=i.RGBA32F),T===i.HALF_FLOAT&&(B=i.RGBA16F),T===i.UNSIGNED_BYTE&&(B=Q===_t?i.SRGB8_ALPHA8:i.RGBA8),T===i.UNSIGNED_SHORT_4_4_4_4&&(B=i.RGBA4),T===i.UNSIGNED_SHORT_5_5_5_1&&(B=i.RGB5_A1)}return(B===i.R16F||B===i.R32F||B===i.RG16F||B===i.RG32F||B===i.RGBA16F||B===i.RGBA32F)&&e.get("EXT_color_buffer_float"),B}function v(R,S){let T;return R?S===null||S===Ss||S===yr?T=i.DEPTH24_STENCIL8:S===Yn?T=i.DEPTH32F_STENCIL8:S===mo&&(T=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ss||S===yr?T=i.DEPTH_COMPONENT24:S===Yn?T=i.DEPTH_COMPONENT32F:S===mo&&(T=i.DEPTH_COMPONENT16),T}function O(R,S){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Jt&&R.minFilter!==dn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function I(R){let S=R.target;S.removeEventListener("dispose",I),U(S),S.isVideoTexture&&h.delete(S)}function D(R){let S=R.target;S.removeEventListener("dispose",D),w(S)}function U(R){let S=n.get(R);if(S.__webglInit===void 0)return;let T=R.source,X=d.get(T);if(X){let k=X[S.__cacheKey];k.usedTimes--,k.usedTimes===0&&E(R),Object.keys(X).length===0&&d.delete(T)}n.remove(R)}function E(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let T=R.source,X=d.get(T);delete X[S.__cacheKey],o.memory.textures--}function w(R){let S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(S.__webglFramebuffer[X]))for(let k=0;k<S.__webglFramebuffer[X].length;k++)i.deleteFramebuffer(S.__webglFramebuffer[X][k]);else i.deleteFramebuffer(S.__webglFramebuffer[X]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[X])}else{if(Array.isArray(S.__webglFramebuffer))for(let X=0;X<S.__webglFramebuffer.length;X++)i.deleteFramebuffer(S.__webglFramebuffer[X]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let X=0;X<S.__webglColorRenderbuffer.length;X++)S.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[X]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let T=R.textures;for(let X=0,k=T.length;X<k;X++){let B=n.get(T[X]);B.__webglTexture&&(i.deleteTexture(B.__webglTexture),o.memory.textures--),n.remove(T[X])}n.remove(R)}let N=0;function F(){N=0}function z(){let R=N;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),N+=1,R}function K(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function j(R,S){let T=n.get(R);if(R.isVideoTexture&&be(R),R.isRenderTargetTexture===!1&&R.version>0&&T.__version!==R.version){let X=R.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(T,R,S);return}}t.bindTexture(i.TEXTURE_2D,T.__webglTexture,i.TEXTURE0+S)}function J(R,S){let T=n.get(R);if(R.version>0&&T.__version!==R.version){G(T,R,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,T.__webglTexture,i.TEXTURE0+S)}function ae(R,S){let T=n.get(R);if(R.version>0&&T.__version!==R.version){G(T,R,S);return}t.bindTexture(i.TEXTURE_3D,T.__webglTexture,i.TEXTURE0+S)}function W(R,S){let T=n.get(R);if(R.version>0&&T.__version!==R.version){Y(T,R,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+S)}let x={[rn]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[po]:i.MIRRORED_REPEAT},M={[Jt]:i.NEAREST,[Uh]:i.NEAREST_MIPMAP_NEAREST,[ar]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[ao]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},C={[u0]:i.NEVER,[y0]:i.ALWAYS,[d0]:i.LESS,[$f]:i.LEQUAL,[f0]:i.EQUAL,[g0]:i.GEQUAL,[p0]:i.GREATER,[m0]:i.NOTEQUAL};function V(R,S){if(S.type===Yn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===dn||S.magFilter===ao||S.magFilter===ar||S.magFilter===ii||S.minFilter===dn||S.minFilter===ao||S.minFilter===ar||S.minFilter===ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,x[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,x[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,x[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,M[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,M[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,C[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Jt||S.minFilter!==ar&&S.minFilter!==ii||S.type===Yn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let T=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,T.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ce(R,S){let T=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",I));let X=S.source,k=d.get(X);k===void 0&&(k={},d.set(X,k));let B=K(S);if(B!==R.__cacheKey){k[B]===void 0&&(k[B]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,T=!0),k[B].usedTimes++;let Q=k[R.__cacheKey];Q!==void 0&&(k[R.__cacheKey].usedTimes--,Q.usedTimes===0&&E(S)),R.__cacheKey=B,R.__webglTexture=k[B].texture}return T}function G(R,S,T){let X=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(X=i.TEXTURE_3D);let k=ce(R,S),B=S.source;t.bindTexture(X,R.__webglTexture,i.TEXTURE0+T);let Q=n.get(B);if(B.version!==Q.__version||k===!0){t.activeTexture(i.TEXTURE0+T);let re=rt.getPrimaries(rt.workingColorSpace),H=S.colorSpace===Xi?null:rt.getPrimaries(S.colorSpace),fe=S.colorSpace===Xi||re===H?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let ne=y(S.image,!1,s.maxTextureSize);ne=Me(S,ne);let ye=r.convert(S.format,S.colorSpace),me=r.convert(S.type),he=b(S.internalFormat,ye,me,S.colorSpace,S.isVideoTexture);V(X,S);let de,ke=S.mipmaps,Xe=S.isVideoTexture!==!0,xt=Q.__version===void 0||k===!0,q=B.dataReady,Le=O(S,ne);if(S.isDepthTexture)he=v(S.format===xr,S.type),xt&&(Xe?t.texStorage2D(i.TEXTURE_2D,1,he,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,he,ne.width,ne.height,0,ye,me,null));else if(S.isDataTexture)if(ke.length>0){Xe&&xt&&t.texStorage2D(i.TEXTURE_2D,Le,he,ke[0].width,ke[0].height);for(let le=0,pe=ke.length;le<pe;le++)de=ke[le],Xe?q&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,de.width,de.height,ye,me,de.data):t.texImage2D(i.TEXTURE_2D,le,he,de.width,de.height,0,ye,me,de.data);S.generateMipmaps=!1}else Xe?(xt&&t.texStorage2D(i.TEXTURE_2D,Le,he,ne.width,ne.height),q&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ne.width,ne.height,ye,me,ne.data)):t.texImage2D(i.TEXTURE_2D,0,he,ne.width,ne.height,0,ye,me,ne.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Xe&&xt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,he,ke[0].width,ke[0].height,ne.depth);for(let le=0,pe=ke.length;le<pe;le++)if(de=ke[le],S.format!==Ln)if(ye!==null)if(Xe){if(q)if(S.layerUpdates.size>0){let Ne=lf(de.width,de.height,S.format,S.type);for(let De of S.layerUpdates){let Qe=de.data.subarray(De*Ne/de.data.BYTES_PER_ELEMENT,(De+1)*Ne/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,De,de.width,de.height,1,ye,Qe)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,de.width,de.height,ne.depth,ye,de.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,he,de.width,de.height,ne.depth,0,de.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xe?q&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,de.width,de.height,ne.depth,ye,me,de.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,he,de.width,de.height,ne.depth,0,ye,me,de.data)}else{Xe&&xt&&t.texStorage2D(i.TEXTURE_2D,Le,he,ke[0].width,ke[0].height);for(let le=0,pe=ke.length;le<pe;le++)de=ke[le],S.format!==Ln?ye!==null?Xe?q&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,de.width,de.height,ye,de.data):t.compressedTexImage2D(i.TEXTURE_2D,le,he,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?q&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,de.width,de.height,ye,me,de.data):t.texImage2D(i.TEXTURE_2D,le,he,de.width,de.height,0,ye,me,de.data)}else if(S.isDataArrayTexture)if(Xe){if(xt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,he,ne.width,ne.height,ne.depth),q)if(S.layerUpdates.size>0){let le=lf(ne.width,ne.height,S.format,S.type);for(let pe of S.layerUpdates){let Ne=ne.data.subarray(pe*le/ne.data.BYTES_PER_ELEMENT,(pe+1)*le/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pe,ne.width,ne.height,1,ye,me,Ne)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ye,me,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,he,ne.width,ne.height,ne.depth,0,ye,me,ne.data);else if(S.isData3DTexture)Xe?(xt&&t.texStorage3D(i.TEXTURE_3D,Le,he,ne.width,ne.height,ne.depth),q&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ye,me,ne.data)):t.texImage3D(i.TEXTURE_3D,0,he,ne.width,ne.height,ne.depth,0,ye,me,ne.data);else if(S.isFramebufferTexture){if(xt)if(Xe)t.texStorage2D(i.TEXTURE_2D,Le,he,ne.width,ne.height);else{let le=ne.width,pe=ne.height;for(let Ne=0;Ne<Le;Ne++)t.texImage2D(i.TEXTURE_2D,Ne,he,le,pe,0,ye,me,null),le>>=1,pe>>=1}}else if(ke.length>0){if(Xe&&xt){let le=Pe(ke[0]);t.texStorage2D(i.TEXTURE_2D,Le,he,le.width,le.height)}for(let le=0,pe=ke.length;le<pe;le++)de=ke[le],Xe?q&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,ye,me,de):t.texImage2D(i.TEXTURE_2D,le,he,ye,me,de);S.generateMipmaps=!1}else if(Xe){if(xt){let le=Pe(ne);t.texStorage2D(i.TEXTURE_2D,Le,he,le.width,le.height)}q&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,me,ne)}else t.texImage2D(i.TEXTURE_2D,0,he,ye,me,ne);g(S)&&p(X),Q.__version=B.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Y(R,S,T){if(S.image.length!==6)return;let X=ce(R,S),k=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+T);let B=n.get(k);if(k.version!==B.__version||X===!0){t.activeTexture(i.TEXTURE0+T);let Q=rt.getPrimaries(rt.workingColorSpace),re=S.colorSpace===Xi?null:rt.getPrimaries(S.colorSpace),H=S.colorSpace===Xi||Q===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let fe=S.isCompressedTexture||S.image[0].isCompressedTexture,ne=S.image[0]&&S.image[0].isDataTexture,ye=[];for(let pe=0;pe<6;pe++)!fe&&!ne?ye[pe]=y(S.image[pe],!0,s.maxCubemapSize):ye[pe]=ne?S.image[pe].image:S.image[pe],ye[pe]=Me(S,ye[pe]);let me=ye[0],he=r.convert(S.format,S.colorSpace),de=r.convert(S.type),ke=b(S.internalFormat,he,de,S.colorSpace),Xe=S.isVideoTexture!==!0,xt=B.__version===void 0||X===!0,q=k.dataReady,Le=O(S,me);V(i.TEXTURE_CUBE_MAP,S);let le;if(fe){Xe&&xt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,ke,me.width,me.height);for(let pe=0;pe<6;pe++){le=ye[pe].mipmaps;for(let Ne=0;Ne<le.length;Ne++){let De=le[Ne];S.format!==Ln?he!==null?Xe?q&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne,0,0,De.width,De.height,he,De.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne,ke,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne,0,0,De.width,De.height,he,de,De.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne,ke,De.width,De.height,0,he,de,De.data)}}}else{if(le=S.mipmaps,Xe&&xt){le.length>0&&Le++;let pe=Pe(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,ke,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(ne){Xe?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,ye[pe].width,ye[pe].height,he,de,ye[pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ke,ye[pe].width,ye[pe].height,0,he,de,ye[pe].data);for(let Ne=0;Ne<le.length;Ne++){let Qe=le[Ne].image[pe].image;Xe?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne+1,0,0,Qe.width,Qe.height,he,de,Qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne+1,ke,Qe.width,Qe.height,0,he,de,Qe.data)}}else{Xe?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,he,de,ye[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ke,he,de,ye[pe]);for(let Ne=0;Ne<le.length;Ne++){let De=le[Ne];Xe?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne+1,0,0,he,de,De.image[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne+1,ke,he,de,De.image[pe])}}}g(S)&&p(i.TEXTURE_CUBE_MAP),B.__version=k.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function se(R,S,T,X,k,B){let Q=r.convert(T.format,T.colorSpace),re=r.convert(T.type),H=b(T.internalFormat,Q,re,T.colorSpace),fe=n.get(S),ne=n.get(T);if(ne.__renderTarget=S,!fe.__hasExternalTextures){let ye=Math.max(1,S.width>>B),me=Math.max(1,S.height>>B);k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?t.texImage3D(k,B,H,ye,me,S.depth,0,Q,re,null):t.texImage2D(k,B,H,ye,me,0,Q,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),Ie(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,k,ne.__webglTexture,0,xe(S)):(k===i.TEXTURE_2D||k>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,k,ne.__webglTexture,B),t.bindFramebuffer(i.FRAMEBUFFER,null)}function te(R,S,T){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let X=S.depthTexture,k=X&&X.isDepthTexture?X.type:null,B=v(S.stencilBuffer,k),Q=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=xe(S);Ie(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,B,S.width,S.height):T?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,B,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,B,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,R)}else{let X=S.textures;for(let k=0;k<X.length;k++){let B=X[k],Q=r.convert(B.format,B.colorSpace),re=r.convert(B.type),H=b(B.internalFormat,Q,re,B.colorSpace),fe=xe(S);T&&Ie(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,H,S.width,S.height):Ie(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,H,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,H,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _e(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(S.depthTexture);X.__renderTarget=S,(!X.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),j(S.depthTexture,0);let k=X.__webglTexture,B=xe(S);if(S.depthTexture.format===ur)Ie(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,k,0,B):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,k,0);else if(S.depthTexture.format===xr)Ie(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,k,0,B):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,k,0);else throw new Error("Unknown depthTexture format")}function Te(R){let S=n.get(R),T=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let X=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),X){let k=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,X.removeEventListener("dispose",k)};X.addEventListener("dispose",k),S.__depthDisposeCallback=k}S.__boundDepthTexture=X}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(T)throw new Error("target.depthTexture not supported in Cube render targets");_e(S.__webglFramebuffer,R)}else if(T){S.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[X]),S.__webglDepthbuffer[X]===void 0)S.__webglDepthbuffer[X]=i.createRenderbuffer(),te(S.__webglDepthbuffer[X],R,!1);else{let k=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=S.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,B),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,B)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),te(S.__webglDepthbuffer,R,!1);else{let X=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,k)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(R,S,T){let X=n.get(R);S!==void 0&&se(X.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),T!==void 0&&Te(R)}function Ye(R){let S=R.texture,T=n.get(R),X=n.get(S);R.addEventListener("dispose",D);let k=R.textures,B=R.isWebGLCubeRenderTarget===!0,Q=k.length>1;if(Q||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=S.version,o.memory.textures++),B){T.__webglFramebuffer=[];for(let re=0;re<6;re++)if(S.mipmaps&&S.mipmaps.length>0){T.__webglFramebuffer[re]=[];for(let H=0;H<S.mipmaps.length;H++)T.__webglFramebuffer[re][H]=i.createFramebuffer()}else T.__webglFramebuffer[re]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){T.__webglFramebuffer=[];for(let re=0;re<S.mipmaps.length;re++)T.__webglFramebuffer[re]=i.createFramebuffer()}else T.__webglFramebuffer=i.createFramebuffer();if(Q)for(let re=0,H=k.length;re<H;re++){let fe=n.get(k[re]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&Ie(R)===!1){T.__webglMultisampledFramebuffer=i.createFramebuffer(),T.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,T.__webglMultisampledFramebuffer);for(let re=0;re<k.length;re++){let H=k[re];T.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,T.__webglColorRenderbuffer[re]);let fe=r.convert(H.format,H.colorSpace),ne=r.convert(H.type),ye=b(H.internalFormat,fe,ne,H.colorSpace,R.isXRRenderTarget===!0),me=xe(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,me,ye,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,T.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(T.__webglDepthRenderbuffer=i.createRenderbuffer(),te(T.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(B){t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),V(i.TEXTURE_CUBE_MAP,S);for(let re=0;re<6;re++)if(S.mipmaps&&S.mipmaps.length>0)for(let H=0;H<S.mipmaps.length;H++)se(T.__webglFramebuffer[re][H],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,H);else se(T.__webglFramebuffer[re],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);g(S)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Q){for(let re=0,H=k.length;re<H;re++){let fe=k[re],ne=n.get(fe);t.bindTexture(i.TEXTURE_2D,ne.__webglTexture),V(i.TEXTURE_2D,fe),se(T.__webglFramebuffer,R,fe,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,0),g(fe)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(re=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,X.__webglTexture),V(re,S),S.mipmaps&&S.mipmaps.length>0)for(let H=0;H<S.mipmaps.length;H++)se(T.__webglFramebuffer[H],R,S,i.COLOR_ATTACHMENT0,re,H);else se(T.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,re,0);g(S)&&p(re),t.unbindTexture()}R.depthBuffer&&Te(R)}function ee(R){let S=R.textures;for(let T=0,X=S.length;T<X;T++){let k=S[T];if(g(k)){let B=_(R),Q=n.get(k).__webglTexture;t.bindTexture(B,Q),p(B),t.unbindTexture()}}}let ue=[],L=[];function Re(R){if(R.samples>0){if(Ie(R)===!1){let S=R.textures,T=R.width,X=R.height,k=i.COLOR_BUFFER_BIT,B=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=n.get(R),re=S.length>1;if(re)for(let H=0;H<S.length;H++)t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Q.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Q.__webglFramebuffer);for(let H=0;H<S.length;H++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(k|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(k|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Q.__webglColorRenderbuffer[H]);let fe=n.get(S[H]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,fe,0)}i.blitFramebuffer(0,0,T,X,0,0,T,X,k,i.NEAREST),c===!0&&(ue.length=0,L.length=0,ue.push(i.COLOR_ATTACHMENT0+H),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ue.push(B),L.push(B),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ue))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let H=0;H<S.length;H++){t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,Q.__webglColorRenderbuffer[H]);let fe=n.get(S[H]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.TEXTURE_2D,fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Q.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function xe(R){return Math.min(s.maxSamples,R.samples)}function Ie(R){let S=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function be(R){let S=o.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function Me(R,S){let T=R.colorSpace,X=R.format,k=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||T!==Qt&&T!==Xi&&(rt.getTransfer(T)===_t?(X!==Ln||k!==Si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",T)),S}function Pe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=F,this.setTexture2D=j,this.setTexture2DArray=J,this.setTexture3D=ae,this.setTextureCube=W,this.rebindTextures=we,this.setupRenderTarget=Ye,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=se,this.useMultisampledRTT=Ie}function Ev(i,e){function t(n,s=Xi){let r,o=rt.getTransfer(s);if(n===Si)return i.UNSIGNED_BYTE;if(n===Oh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bf)return i.BYTE;if(n===kf)return i.SHORT;if(n===mo)return i.UNSIGNED_SHORT;if(n===Nh)return i.INT;if(n===Ss)return i.UNSIGNED_INT;if(n===Yn)return i.FLOAT;if(n===Po)return i.HALF_FLOAT;if(n===zf)return i.ALPHA;if(n===Gf)return i.RGB;if(n===Ln)return i.RGBA;if(n===Vf)return i.LUMINANCE;if(n===Wf)return i.LUMINANCE_ALPHA;if(n===ur)return i.DEPTH_COMPONENT;if(n===xr)return i.DEPTH_STENCIL;if(n===Bh)return i.RED;if(n===kh)return i.RED_INTEGER;if(n===Xf)return i.RG;if(n===Hh)return i.RG_INTEGER;if(n===zh)return i.RGBA_INTEGER;if(n===_a||n===va||n===Ma||n===ba)if(o===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_l||n===vl||n===Ml||n===bl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wl||n===El||n===Sl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wl||n===El)return o===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Tl||n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Ul||n===Nl||n===Ol||n===Fl||n===Bl||n===kl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Al)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Il)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ll)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ul)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ol)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wa||n===Hl||n===zl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===wa)return o===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qf||n===Gl||n===Vl||n===Wl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===wa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function Cv(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Jf(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,b,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,_,b):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===fn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===fn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=e.get(p),b=_.envMap,v=_.envMapRotation;b&&(g.envMap.value=b,Ms.copy(v),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),g.envMapRotation.value.setFromMatrix4(Rv.makeRotationFromEuler(Ms)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,_,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=b*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===fn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Iv(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,b){let v=b.program;n.uniformBlockBinding(_,v)}function l(_,b){let v=s[_.id];v===void 0&&(m(_),v=h(_),s[_.id]=v,_.addEventListener("dispose",g));let O=b.program;n.updateUBOMapping(_,O);let I=e.render.frame;r[_.id]!==I&&(d(_),r[_.id]=I)}function h(_){let b=u();_.__bindingPointIndex=b;let v=i.createBuffer(),O=_.__size,I=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,O,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let b=s[_.id],v=_.uniforms,O=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let I=0,D=v.length;I<D;I++){let U=Array.isArray(v[I])?v[I]:[v[I]];for(let E=0,w=U.length;E<w;E++){let N=U[E];if(f(N,I,E,O)===!0){let F=N.__offset,z=Array.isArray(N.value)?N.value:[N.value],K=0;for(let j=0;j<z.length;j++){let J=z[j],ae=y(J);typeof J=="number"||typeof J=="boolean"?(N.__data[0]=J,i.bufferSubData(i.UNIFORM_BUFFER,F+K,N.__data)):J.isMatrix3?(N.__data[0]=J.elements[0],N.__data[1]=J.elements[1],N.__data[2]=J.elements[2],N.__data[3]=0,N.__data[4]=J.elements[3],N.__data[5]=J.elements[4],N.__data[6]=J.elements[5],N.__data[7]=0,N.__data[8]=J.elements[6],N.__data[9]=J.elements[7],N.__data[10]=J.elements[8],N.__data[11]=0):(J.toArray(N.__data,K),K+=ae.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,b,v,O){let I=_.value,D=b+"_"+v;if(O[D]===void 0)return typeof I=="number"||typeof I=="boolean"?O[D]=I:O[D]=I.clone(),!0;{let U=O[D];if(typeof I=="number"||typeof I=="boolean"){if(U!==I)return O[D]=I,!0}else if(U.equals(I)===!1)return U.copy(I),!0}return!1}function m(_){let b=_.uniforms,v=0,O=16;for(let D=0,U=b.length;D<U;D++){let E=Array.isArray(b[D])?b[D]:[b[D]];for(let w=0,N=E.length;w<N;w++){let F=E[w],z=Array.isArray(F.value)?F.value:[F.value];for(let K=0,j=z.length;K<j;K++){let J=z[K],ae=y(J),W=v%O,x=W%ae.boundary,M=W+x;v+=x,M!==0&&O-M<ae.storage&&(v+=O-M),F.__data=new Float32Array(ae.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=ae.storage}}}let I=v%O;return I>0&&(v+=O-I),_.__size=v,_.__cache={},this}function y(_){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),b}function g(_){let b=_.target;b.removeEventListener("dispose",g);let v=o.indexOf(b.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}function ca(i,e,t,n,s,r){rr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Qr.x=r*rr.x-s*rr.y,Qr.y=s*rr.x+r*rr.y):Qr.copy(rr),i.copy(e),i.x+=Qr.x,i.y+=Qr.y,i.applyMatrix4(ip)}function da(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(Oa.fromBufferAttribute(o,s),Fa.fromBufferAttribute(o,r),t.distanceSqToSegment(Oa,Fa,nl,Mf)>n)return;nl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(nl);if(!(c<e.near||c>e.far))return{distance:c,point:Mf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}function Sf(i,e,t,n,s,r,o){let a=ch.distanceSqToPoint(i);if(a<t){let c=new P;ch.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function Xh(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}function Tf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Uv(i,e){let t=1-i;return t*t*e}function Nv(i,e){return 2*(1-i)*i*e}function Ov(i,e){return i*i*e}function uo(i,e,t,n){return Uv(i,e)+Nv(i,t)+Ov(i,n)}function Fv(i,e){let t=1-i;return t*t*t*e}function Bv(i,e){let t=1-i;return 3*t*t*i*e}function kv(i,e){return 3*(1-i)*i*i*e}function Hv(i,e){return i*i*i*e}function fo(i,e,t,n,s){return Fv(i,e)+Bv(i,t)+kv(i,n)+Hv(i,s)}function sp(i,e,t,n,s){let r,o;if(s===iM(i,e,t,n)>0)for(r=e;r<t;r+=n)o=Af(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=Af(r,i[r],i[r+1],o);return o&&ic(o,o.next)&&(Ro(o),o=o.next),o}function Is(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ic(t,t.next)||Lt(t.prev,t,t.next)===0)){if(Ro(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function To(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Jv(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Vv(i,n,s,r):Gv(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Ro(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Wv(Is(i),e,t),To(i,e,t,n,s,r,2)):o===2&&Xv(i,e,t,n,s,r):To(Is(i),e,t,n,s,r,1);break}}}function Gv(i){let e=i.prev,t=i,n=i.next;if(Lt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l,m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&lr(s,a,r,c,o,l,m.x,m.y)&&Lt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Vv(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Lt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,m=h<u?h<d?h:d:u<d?u:d,y=a>c?a>l?a:l:c>l?c:l,g=h>u?h>d?h:d:u>d?u:d,p=gh(f,m,e,t,n),_=gh(y,g,e,t,n),b=i.prevZ,v=i.nextZ;for(;b&&b.z>=p&&v&&v.z<=_;){if(b.x>=f&&b.x<=y&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&lr(a,h,c,u,l,d,b.x,b.y)&&Lt(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=f&&v.x<=y&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&lr(a,h,c,u,l,d,v.x,v.y)&&Lt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=y&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&lr(a,h,c,u,l,d,b.x,b.y)&&Lt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=_;){if(v.x>=f&&v.x<=y&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&lr(a,h,c,u,l,d,v.x,v.y)&&Lt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Wv(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!ic(s,r)&&rp(s,n,n.next,r)&&Ao(s,r)&&Ao(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ro(n),Ro(n.next),n=i=r),n=n.next}while(n!==i);return Is(n)}function Xv(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&eM(o,a)){let c=op(o,a);o=Is(o,o.next),c=Is(c,c.next),To(o,e,t,n,s,r,0),To(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function qv(i,e,t,n){let s=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=sp(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Qv(l));for(s.sort(Yv),r=0;r<s.length;r++)t=$v(s[r],t);return t}function Yv(i,e){return i.x-e.x}function $v(i,e){let t=Zv(i,e);if(!t)return e;let n=op(t,i);return Is(n,n.next),Is(t,t.next)}function Zv(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&lr(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Ao(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&Kv(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function Kv(i,e){return Lt(i.prev,i,e.prev)<0&&Lt(e.next,i,i.next)<0}function Jv(i,e,t,n){let s=i;do s.z===0&&(s.z=gh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,jv(s)}function jv(i){let e,t,n,s,r,o,a,c,l=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(o>1);return i}function gh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Qv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function lr(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function eM(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!tM(i,e)&&(Ao(i,e)&&Ao(e,i)&&nM(i,e)&&(Lt(i.prev,i,e.prev)||Lt(i,e.prev,e))||ic(i,e)&&Lt(i.prev,i,i.next)>0&&Lt(e.prev,e,e.next)>0)}function Lt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ic(i,e){return i.x===e.x&&i.y===e.y}function rp(i,e,t,n){let s=ya(Lt(i,e,t)),r=ya(Lt(i,e,n)),o=ya(Lt(t,n,i)),a=ya(Lt(t,n,e));return!!(s!==r&&o!==a||s===0&&ga(i,t,e)||r===0&&ga(i,n,e)||o===0&&ga(t,i,n)||a===0&&ga(t,e,n))}function ga(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ya(i){return i>0?1:i<0?-1:0}function tM(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&rp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ao(i,e){return Lt(i.prev,i,i.next)<0?Lt(i,e,i.next)>=0&&Lt(i,i.prev,e)>=0:Lt(i,e,i.prev)<0||Lt(i,i.next,e)<0}function nM(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function op(i,e){let t=new yh(i.i,i.x,i.y),n=new yh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Af(i,e,t,n){let s=new yh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ro(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yh(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function iM(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}function Rf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Cf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function rM(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function oM(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}function xa(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function aM(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function cM(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function If(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function ap(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}function lM(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ai;case"vector":case"vector2":case"vector3":case"vector4":return Ci;case"color":return Ya;case"quaternion":return Ri;case"bool":case"boolean":return ts;case"string":return ns}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function hM(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=lM(i.type);if(i.times===void 0){let t=[],n=[];ap(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}function Nf(i,e){return i.distance-e.distance}function Ch(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Ch(r[o],e,t,!0)}}var Ih,Lm,cd,Dm,Of,Ph,vi,si,fn,Rt,$i,hr,ld,hd,ud,Um,ws,Nm,Om,Fm,Bm,km,Hm,zm,Gm,cl,ll,Vm,Wm,Xm,qm,Ym,$m,Zm,Km,Jm,hl,ul,dl,pr,fl,pl,ml,gl,Lh,jm,Qm,Zi,e0,t0,n0,Dh,i0,s0,r0,dd,o0,Ff,mr,gr,yl,xl,Qa,rn,bi,po,Jt,Uh,ar,dn,ao,ii,Si,Bf,kf,mo,Nh,Ss,Yn,Po,Oh,Fh,yr,Hf,zf,Gf,Ln,Vf,Wf,ur,xr,Bh,kh,Xf,Hh,zh,_a,va,Ma,ba,_l,vl,Ml,bl,wl,El,Sl,Tl,Al,Rl,Cl,Il,Pl,Ll,Dl,Ul,Nl,Ol,Fl,Bl,kl,wa,Hl,zl,qf,Gl,Vl,Wl,_r,vr,Tc,fd,pd,md,a0,Yf,ec,Lo,c0,l0,Gh,h0,Xi,at,Qt,tc,_t,Gs,gd,u0,d0,f0,$f,p0,m0,g0,y0,Xl,yd,wi,Ea,Ji,Zt,xd,co,Mr,Bt,ge,Ke,Ac,_d,rt,vd,Md,bd,wd,Ed,Vs,ql,B0,Sa,k0,Wt,ht,Yl,Ti,Ta,$l,Nt,P,Cc,Sd,pn,pi,Vn,Ho,Ws,Xs,qs,ki,Hi,gs,$r,zo,Go,ys,H0,Zr,Pc,En,mi,Lc,Vo,zi,Dc,Wo,Uc,Ts,Ve,Ys,Wn,z0,G0,Gi,Xo,bn,Td,Ad,jt,yo,V0,Rd,$s,gi,qo,Kr,W0,X0,Cd,Id,Pd,Ld,q0,Zs,Nc,Ct,Xn,yi,Oc,xi,Ks,Js,Dd,Fc,Bc,kc,Hc,zc,Gc,qi,Kf,Vi,Yo,Se,Kt,Y0,on,Et,Ot,$o,gt,Aa,Ra,it,$0,Pn,Wc,js,wn,Jr,Vt,Dt,Ud,xs,Zo,Nd,Ko,Jo,jo,Xc,Qo,Od,ea,$e,je,J0,j0,Q0,mn,Ca,Wi,Fd,Bd,Ft,Qs,er,Zl,Ia,Kl,qc,eg,tg,Mi,_s,na,xo,qt,ig,sg,rg,og,ag,cg,lg,hg,ug,dg,fg,pg,mg,gg,yg,xg,_g,vg,Mg,bg,wg,Eg,Sg,Tg,Ag,Rg,Cg,Ig,Pg,Lg,Dg,Ug,Ng,Og,Fg,Bg,kg,Hg,zg,Gg,Vg,Wg,Xg,qg,Yg,$g,Zg,Kg,Jg,jg,Qg,ey,ty,ny,iy,sy,ry,oy,ay,cy,ly,hy,uy,dy,fy,py,my,gy,yy,xy,_y,vy,My,by,wy,Ey,Sy,Ty,Ay,Ry,Cy,Iy,Py,Ly,Dy,Uy,Ny,Oy,Fy,By,ky,Hy,zy,Gy,Vy,Wy,Xy,qy,Yy,$y,Zy,Ky,Jy,jy,Qy,ex,tx,nx,ix,sx,rx,ox,ax,cx,lx,hx,ux,dx,fx,px,mx,gx,yx,xx,_x,vx,Mx,bx,wx,Ex,Sx,Tx,Ax,Rx,Cx,Ix,Px,Lx,Dx,Ux,Nx,tt,Ce,ni,ia,vs,Ox,wr,cr,kd,Es,Yc,Hd,$c,Zc,Kc,Jc,bs,tr,zd,Pa,La,Qf,Xd,ep,tp,np,qd,Yd,$d,Zd,Kd,Jl,jl,Ql,jc,fr,k_,H_,Qd,ra,Z_,K_,j_,ov,th,nh,fv,ih,sh,yv,xv,vv,rh,nt,Sv,ho,Tv,Av,oh,ah,Ms,Rv,_o,As,Er,Sr,nn,Rs,vo,nr,jr,ir,sr,rr,Qr,ip,oa,eo,aa,hf,Qc,uf,Da,df,ff,pf,Pv,mf,la,el,gf,tl,Ua,Mo,Na,yf,Lv,Tr,Cs,or,xf,ha,_f,Dv,to,no,ji,bo,Oa,Fa,vf,io,ua,nl,Mf,Ar,bf,wf,Ba,ka,wo,Ef,ch,fa,pa,Ha,an,Un,Eo,lh,ma,il,sl,rl,hh,za,uh,Ga,dh,Va,fh,Wa,ph,mh,So,Qi,$n,ri,ot,It,Xa,Zn,oi,zv,Ki,qa,sM,ai,Rr,Cr,ze,Sn,Je,Tn,lt,es,xh,_h,vh,Nn,ts,Ya,Ai,Mh,Ri,ns,Ci,$a,Yi,bh,uM,Ii,_i,wh,Co,Eh,Za,Ir,is,ol,Pf,Lf,Io,Sh,Ka,Df,so,al,Th,Kn,Ah,Jn,ss,Ja,qh,dM,Yh,fM,pM,mM,gM,yM,xM,_M,Rh,wt,Nb,Uf,ja,ci=At(()=>{Ih="170",Lm=0,cd=1,Dm=2,Of=1,Ph=2,vi=3,si=0,fn=1,Rt=2,$i=0,hr=1,ld=2,hd=3,ud=4,Um=5,ws=100,Nm=101,Om=102,Fm=103,Bm=104,km=200,Hm=201,zm=202,Gm=203,cl=204,ll=205,Vm=206,Wm=207,Xm=208,qm=209,Ym=210,$m=211,Zm=212,Km=213,Jm=214,hl=0,ul=1,dl=2,pr=3,fl=4,pl=5,ml=6,gl=7,Lh=0,jm=1,Qm=2,Zi=0,e0=1,t0=2,n0=3,Dh=4,i0=5,s0=6,r0=7,dd="attached",o0="detached",Ff=300,mr=301,gr=302,yl=303,xl=304,Qa=306,rn=1e3,bi=1001,po=1002,Jt=1003,Uh=1004,ar=1005,dn=1006,ao=1007,ii=1008,Si=1009,Bf=1010,kf=1011,mo=1012,Nh=1013,Ss=1014,Yn=1015,Po=1016,Oh=1017,Fh=1018,yr=1020,Hf=35902,zf=1021,Gf=1022,Ln=1023,Vf=1024,Wf=1025,ur=1026,xr=1027,Bh=1028,kh=1029,Xf=1030,Hh=1031,zh=1033,_a=33776,va=33777,Ma=33778,ba=33779,_l=35840,vl=35841,Ml=35842,bl=35843,wl=36196,El=37492,Sl=37496,Tl=37808,Al=37809,Rl=37810,Cl=37811,Il=37812,Pl=37813,Ll=37814,Dl=37815,Ul=37816,Nl=37817,Ol=37818,Fl=37819,Bl=37820,kl=37821,wa=36492,Hl=36494,zl=36495,qf=36283,Gl=36284,Vl=36285,Wl=36286,_r=2300,vr=2301,Tc=2302,fd=2400,pd=2401,md=2402,a0=2500,Yf=0,ec=1,Lo=2,c0=3200,l0=3201,Gh=0,h0=1,Xi="",at="srgb",Qt="srgb-linear",tc="linear",_t="srgb",Gs=7680,gd=519,u0=512,d0=513,f0=514,$f=515,p0=516,m0=517,g0=518,y0=519,Xl=35044,yd="300 es",wi=2e3,Ea=2001,Ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xd=1234567,co=Math.PI/180,Mr=180/Math.PI;Bt={DEG2RAD:co,RAD2DEG:Mr,generateUUID:Dn,clamp:Ht,euclideanModulo:Vh,mapLinear:x0,inverseLerp:_0,lerp:lo,damp:v0,pingpong:M0,smoothstep:b0,smootherstep:w0,randInt:E0,randFloat:S0,randFloatSpread:T0,seededRandom:A0,degToRad:R0,radToDeg:C0,isPowerOfTwo:I0,ceilPowerOfTwo:P0,floorPowerOfTwo:L0,setQuaternionFromProperEuler:D0,normalize:mt,denormalize:qn},ge=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ke=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],y=s[0],g=s[3],p=s[6],_=s[1],b=s[4],v=s[7],O=s[2],I=s[5],D=s[8];return r[0]=o*y+a*_+c*O,r[3]=o*g+a*b+c*I,r[6]=o*p+a*v+c*D,r[1]=l*y+h*_+u*O,r[4]=l*g+h*b+u*I,r[7]=l*p+h*v+u*D,r[2]=d*y+f*_+m*O,r[5]=d*g+f*b+m*I,r[8]=d*p+f*v+m*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=u*y,e[1]=(s*l-h*n)*y,e[2]=(a*n-s*o)*y,e[3]=d*y,e[4]=(h*t-s*c)*y,e[5]=(s*r-a*t)*y,e[6]=f*y,e[7]=(n*c-l*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ac.makeScale(e,t)),this}rotate(e){return this.premultiply(Ac.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ac.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ac=new Ke;_d={};rt={enabled:!0,workingColorSpace:Qt,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===_t&&(i.r=Ei(i.r),i.g=Ei(i.g),i.b=Ei(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===_t&&(i.r=dr(i.r),i.g=dr(i.g),i.b=dr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Xi?tc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};vd=[.64,.33,.3,.6,.15,.06],Md=[.2126,.7152,.0722],bd=[.3127,.329],wd=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ed=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);rt.define({[Qt]:{primaries:vd,whitePoint:bd,transfer:tc,toXYZ:wd,fromXYZ:Ed,luminanceCoefficients:Md,workingColorSpaceConfig:{unpackColorSpace:at},outputColorSpaceConfig:{drawingBufferColorSpace:at}},[at]:{primaries:vd,whitePoint:bd,transfer:_t,toXYZ:wd,fromXYZ:Ed,luminanceCoefficients:Md,outputColorSpaceConfig:{drawingBufferColorSpace:at}}});ql=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Vs===void 0&&(Vs=go("canvas")),Vs.width=e.width,Vs.height=e.height;let n=Vs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Vs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=go("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ei(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ei(t[n]/255)*255):t[n]=Ei(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},B0=0,Sa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=Dn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Rc(s[o].image)):r.push(Rc(s[o]))}else r=Rc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};k0=0,Wt=class i extends Ji{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=bi,s=bi,r=dn,o=ii,a=Ln,c=Si,l=i.DEFAULT_ANISOTROPY,h=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Dn(),this.name="",this.source=new Sa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ff)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rn:e.x=e.x-Math.floor(e.x);break;case bi:e.x=e.x<0?0:1;break;case po:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rn:e.y=e.y-Math.floor(e.y);break;case bi:e.y=e.y<0?0:1;break;case po:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=Ff;Wt.DEFAULT_ANISOTROPY=1;ht=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],y=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,v=(f+1)/2,O=(p+1)/2,I=(h+d)/4,D=(u+y)/4,U=(m+g)/4;return b>v&&b>O?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=I/n,r=D/n):v>O?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=I/s,r=U/s):O<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),n=D/r,s=U/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-m)*(g-m)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(u-y)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yl=class extends Ji{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Wt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Sa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ti=class extends Yl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ta=class extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},$l=class extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Nt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],y=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=y;return}if(u!==y||c!==d||l!==f||h!==m){let g=1-a,p=c*d+l*f+h*m+u*y,_=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let O=Math.sqrt(b),I=Math.atan2(O,p*_);g=Math.sin(g*I)/O,a=Math.sin(a*I)/O}let v=a*_;if(c=c*g+d*v,l=l*g+f*v,h=h*g+m*v,u=u*g+y*v,g===1-a){let O=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=O,l*=O,h*=O,u*=O}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-a*f,e[t+2]=l*m+h*f+a*d-c*u,e[t+3]=h*m-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Cc.copy(this).projectOnVector(e),this.sub(Cc)}reflect(e){return this.sub(Cc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cc=new P,Sd=new Nt,pn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Vn):Vn.fromBufferAttribute(r,o),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ho.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ho.copy(n.boundingBox)),Ho.applyMatrix4(e.matrixWorld),this.union(Ho)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($r),zo.subVectors(this.max,$r),Ws.subVectors(e.a,$r),Xs.subVectors(e.b,$r),qs.subVectors(e.c,$r),ki.subVectors(Xs,Ws),Hi.subVectors(qs,Xs),gs.subVectors(Ws,qs);let t=[0,-ki.z,ki.y,0,-Hi.z,Hi.y,0,-gs.z,gs.y,ki.z,0,-ki.x,Hi.z,0,-Hi.x,gs.z,0,-gs.x,-ki.y,ki.x,0,-Hi.y,Hi.x,0,-gs.y,gs.x,0];return!Ic(t,Ws,Xs,qs,zo)||(t=[1,0,0,0,1,0,0,0,1],!Ic(t,Ws,Xs,qs,zo))?!1:(Go.crossVectors(ki,Hi),t=[Go.x,Go.y,Go.z],Ic(t,Ws,Xs,qs,zo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},pi=[new P,new P,new P,new P,new P,new P,new P,new P],Vn=new P,Ho=new pn,Ws=new P,Xs=new P,qs=new P,ki=new P,Hi=new P,gs=new P,$r=new P,zo=new P,Go=new P,ys=new P;H0=new pn,Zr=new P,Pc=new P,En=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):H0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zr.subVectors(e,this.center);let t=Zr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Zr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zr.copy(e.center).add(Pc)),this.expandByPoint(Zr.copy(e.center).sub(Pc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},mi=new P,Lc=new P,Vo=new P,zi=new P,Dc=new P,Wo=new P,Uc=new P,Ts=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Lc.copy(e).add(t).multiplyScalar(.5),Vo.copy(t).sub(e).normalize(),zi.copy(this.origin).sub(Lc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Vo),a=zi.dot(this.direction),c=-zi.dot(Vo),l=zi.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let y=1/h;u*=y,d*=y,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Lc).addScaledVector(Vo,d),f}intersectSphere(e,t){mi.subVectors(e.center,this.origin);let n=mi.dot(this.direction),s=mi.dot(mi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,n,s,r){Dc.subVectors(t,e),Wo.subVectors(n,e),Uc.crossVectors(Dc,Wo);let o=this.direction.dot(Uc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;zi.subVectors(this.origin,e);let c=a*this.direction.dot(Wo.crossVectors(zi,Wo));if(c<0)return null;let l=a*this.direction.dot(Dc.cross(zi));if(l<0||c+l>o)return null;let h=-a*zi.dot(Uc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ve=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,d,f,m,y,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,d,f,m,y,g)}set(e,t,n,s,r,o,a,c,l,h,u,d,f,m,y,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ys.setFromMatrixColumn(e,0).length(),r=1/Ys.setFromMatrixColumn(e,1).length(),o=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,m=a*h,y=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-y*l,t[9]=-a*c,t[2]=y-d*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,m=l*h,y=l*u;t[0]=d+y*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=y+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,m=l*h,y=l*u;t[0]=d-y*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=y-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,m=a*h,y=a*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+y,t[1]=c*u,t[5]=y*l+d,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,m=a*c,y=a*l;t[0]=c*h,t[4]=y-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-y*u}else if(e.order==="XZY"){let d=o*c,f=o*l,m=a*c,y=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+y,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(z0,e,G0)}lookAt(e,t,n){let s=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Gi.crossVectors(n,bn),Gi.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Gi.crossVectors(n,bn)),Gi.normalize(),Xo.crossVectors(bn,Gi),s[0]=Gi.x,s[4]=Xo.x,s[8]=bn.x,s[1]=Gi.y,s[5]=Xo.y,s[9]=bn.y,s[2]=Gi.z,s[6]=Xo.z,s[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],y=n[6],g=n[10],p=n[14],_=n[3],b=n[7],v=n[11],O=n[15],I=s[0],D=s[4],U=s[8],E=s[12],w=s[1],N=s[5],F=s[9],z=s[13],K=s[2],j=s[6],J=s[10],ae=s[14],W=s[3],x=s[7],M=s[11],C=s[15];return r[0]=o*I+a*w+c*K+l*W,r[4]=o*D+a*N+c*j+l*x,r[8]=o*U+a*F+c*J+l*M,r[12]=o*E+a*z+c*ae+l*C,r[1]=h*I+u*w+d*K+f*W,r[5]=h*D+u*N+d*j+f*x,r[9]=h*U+u*F+d*J+f*M,r[13]=h*E+u*z+d*ae+f*C,r[2]=m*I+y*w+g*K+p*W,r[6]=m*D+y*N+g*j+p*x,r[10]=m*U+y*F+g*J+p*M,r[14]=m*E+y*z+g*ae+p*C,r[3]=_*I+b*w+v*K+O*W,r[7]=_*D+b*N+v*j+O*x,r[11]=_*U+b*F+v*J+O*M,r[15]=_*E+b*z+v*ae+O*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],y=e[7],g=e[11],p=e[15];return m*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+y*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+g*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],y=e[13],g=e[14],p=e[15],_=u*g*l-y*d*l+y*c*f-a*g*f-u*c*p+a*d*p,b=m*d*l-h*g*l-m*c*f+o*g*f+h*c*p-o*d*p,v=h*y*l-m*u*l+m*a*f-o*y*f-h*a*p+o*u*p,O=m*u*c-h*y*c-m*a*d+o*y*d+h*a*g-o*u*g,I=t*_+n*b+s*v+r*O;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/I;return e[0]=_*D,e[1]=(y*d*r-u*g*r-y*s*f+n*g*f+u*s*p-n*d*p)*D,e[2]=(a*g*r-y*c*r+y*s*l-n*g*l-a*s*p+n*c*p)*D,e[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*D,e[4]=b*D,e[5]=(h*g*r-m*d*r+m*s*f-t*g*f-h*s*p+t*d*p)*D,e[6]=(m*c*r-o*g*r-m*s*l+t*g*l+o*s*p-t*c*p)*D,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*f+t*c*f)*D,e[8]=v*D,e[9]=(m*u*r-h*y*r-m*n*f+t*y*f+h*n*p-t*u*p)*D,e[10]=(o*y*r-m*a*r+m*n*l-t*y*l-o*n*p+t*a*p)*D,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*D,e[12]=O*D,e[13]=(h*y*s-m*u*s+m*n*d-t*y*d-h*n*g+t*u*g)*D,e[14]=(m*a*s-o*y*s-m*n*c+t*y*c+o*n*g-t*a*g)*D,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*d+t*a*d)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,y=o*h,g=o*u,p=a*u,_=c*l,b=c*h,v=c*u,O=n.x,I=n.y,D=n.z;return s[0]=(1-(y+p))*O,s[1]=(f+v)*O,s[2]=(m-b)*O,s[3]=0,s[4]=(f-v)*I,s[5]=(1-(d+p))*I,s[6]=(g+_)*I,s[7]=0,s[8]=(m+b)*D,s[9]=(g-_)*D,s[10]=(1-(d+y))*D,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ys.set(s[0],s[1],s[2]).length(),o=Ys.set(s[4],s[5],s[6]).length(),a=Ys.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Wn.copy(this);let l=1/r,h=1/o,u=1/a;return Wn.elements[0]*=l,Wn.elements[1]*=l,Wn.elements[2]*=l,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=u,Wn.elements[9]*=u,Wn.elements[10]*=u,t.setFromRotationMatrix(Wn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=wi){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),f,m;if(a===wi)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Ea)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=wi){let c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(o-r),d=(t+e)*l,f=(n+s)*h,m,y;if(a===wi)m=(o+r)*u,y=-2*u;else if(a===Ea)m=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=y,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ys=new P,Wn=new Ve,z0=new P(0,0,0),G0=new P(1,1,1),Gi=new P,Xo=new P,bn=new P,Td=new Ve,Ad=new Nt,jt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Td.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Td,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ad.setFromEuler(this),this.setFromQuaternion(Ad,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jt.DEFAULT_ORDER="XYZ";yo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},V0=0,Rd=new P,$s=new Nt,gi=new Ve,qo=new P,Kr=new P,W0=new P,X0=new Nt,Cd=new P(1,0,0),Id=new P(0,1,0),Pd=new P(0,0,1),Ld={type:"added"},q0={type:"removed"},Zs={type:"childadded",child:null},Nc={type:"childremoved",child:null},Ct=class i extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=Dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new jt,n=new Nt,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new Ke}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.multiply($s),this}rotateOnWorldAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.premultiply($s),this}rotateX(e){return this.rotateOnAxis(Cd,e)}rotateY(e){return this.rotateOnAxis(Id,e)}rotateZ(e){return this.rotateOnAxis(Pd,e)}translateOnAxis(e,t){return Rd.copy(e).applyQuaternion(this.quaternion),this.position.add(Rd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cd,e)}translateY(e){return this.translateOnAxis(Id,e)}translateZ(e){return this.translateOnAxis(Pd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qo.copy(e):qo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Kr,qo,this.up):gi.lookAt(qo,Kr,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),$s.setFromRotationMatrix(gi),this.quaternion.premultiply($s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ld),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(q0),Nc.child=e,this.dispatchEvent(Nc),Nc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ld),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,e,W0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,X0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ct.DEFAULT_UP=new P(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Xn=new P,yi=new P,Oc=new P,xi=new P,Ks=new P,Js=new P,Dd=new P,Fc=new P,Bc=new P,kc=new P,Hc=new ht,zc=new ht,Gc=new ht,qi=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Xn.subVectors(e,t),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Xn.subVectors(s,t),yi.subVectors(n,t),Oc.subVectors(e,t);let o=Xn.dot(Xn),a=Xn.dot(yi),c=Xn.dot(Oc),l=yi.dot(yi),h=yi.dot(Oc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,xi.x),c.addScaledVector(o,xi.y),c.addScaledVector(a,xi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Hc.setScalar(0),zc.setScalar(0),Gc.setScalar(0),Hc.fromBufferAttribute(e,t),zc.fromBufferAttribute(e,n),Gc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Hc,r.x),o.addScaledVector(zc,r.y),o.addScaledVector(Gc,r.z),o}static isFrontFacing(e,t,n,s){return Xn.subVectors(n,t),yi.subVectors(e,t),Xn.cross(yi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Xn.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ks.subVectors(s,n),Js.subVectors(r,n),Fc.subVectors(e,n);let c=Ks.dot(Fc),l=Js.dot(Fc);if(c<=0&&l<=0)return t.copy(n);Bc.subVectors(e,s);let h=Ks.dot(Bc),u=Js.dot(Bc);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Ks,o);kc.subVectors(e,r);let f=Ks.dot(kc),m=Js.dot(kc);if(m>=0&&f<=m)return t.copy(r);let y=f*l-c*m;if(y<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Js,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Dd.subVectors(r,s),a=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(Dd,a);let p=1/(g+y+d);return o=y*p,a=d*p,t.copy(n).addScaledVector(Ks,o).addScaledVector(Js,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},Yo={h:0,s:0,l:0};Se=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=at){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=rt.workingColorSpace){if(e=Vh(e,1),t=Ht(t,0,1),n=Ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Vc(o,r,e+1/3),this.g=Vc(o,r,e),this.b=Vc(o,r,e-1/3)}return rt.toWorkingColorSpace(this,s),this}setStyle(e,t=at){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=at){let n=Kf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=at){return rt.fromWorkingColorSpace(Kt.copy(this),e),Math.round(Ht(Kt.r*255,0,255))*65536+Math.round(Ht(Kt.g*255,0,255))*256+Math.round(Ht(Kt.b*255,0,255))}getHexString(e=at){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.fromWorkingColorSpace(Kt.copy(this),t);let n=Kt.r,s=Kt.g,r=Kt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.fromWorkingColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=at){rt.fromWorkingColorSpace(Kt.copy(this),e);let t=Kt.r,n=Kt.g,s=Kt.b;return e!==at?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Vi),this.setHSL(Vi.h+e,Vi.s+t,Vi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vi),e.getHSL(Yo);let n=lo(Vi.h,Yo.h,t),s=lo(Vi.s,Yo.s,t),r=lo(Vi.l,Yo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kt=new Se;Se.NAMES=Kf;Y0=0,on=class extends Ji{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=Dn(),this.name="",this.blending=hr,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cl,this.blendDst=ll,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gs,this.stencilZFail=Gs,this.stencilZPass=Gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hr&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==cl&&(n.blendSrc=this.blendSrc),this.blendDst!==ll&&(n.blendDst=this.blendDst),this.blendEquation!==ws&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==pr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Et=class extends on{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jt,this.combine=Lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ot=new P,$o=new ge,gt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xl,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$o.fromBufferAttribute(this,t),$o.applyMatrix3(e),this.setXY(t,$o.x,$o.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qn(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array),r=mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xl&&(e.usage=this.usage),e}},Aa=class extends gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ra=class extends gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},it=class extends gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},$0=0,Pn=new Ve,Wc=new Ct,js=new P,wn=new pn,Jr=new pn,Vt=new P,Dt=class i extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=Dn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zf(e)?Ra:Aa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,n){return Pn.makeTranslation(e,t,n),this.applyMatrix4(Pn),this}scale(e,t,n){return Pn.makeScale(e,t,n),this.applyMatrix4(Pn),this}lookAt(e){return Wc.lookAt(e),Wc.updateMatrix(),this.applyMatrix4(Wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new it(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new En);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Jr.setFromBufferAttribute(a),this.morphTargetsRelative?(Vt.addVectors(wn.min,Jr.min),wn.expandByPoint(Vt),Vt.addVectors(wn.max,Jr.max),wn.expandByPoint(Vt)):(wn.expandByPoint(Jr.min),wn.expandByPoint(Jr.max))}wn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Vt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Vt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Vt.fromBufferAttribute(a,l),c&&(js.fromBufferAttribute(e,l),Vt.add(js)),s=Math.max(s,n.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<n.count;U++)a[U]=new P,c[U]=new P;let l=new P,h=new P,u=new P,d=new ge,f=new ge,m=new ge,y=new P,g=new P;function p(U,E,w){l.fromBufferAttribute(n,U),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,w),d.fromBufferAttribute(r,U),f.fromBufferAttribute(r,E),m.fromBufferAttribute(r,w),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let N=1/(f.x*m.y-m.x*f.y);isFinite(N)&&(y.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(N),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(N),a[U].add(y),a[E].add(y),a[w].add(y),c[U].add(g),c[E].add(g),c[w].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let U=0,E=_.length;U<E;++U){let w=_[U],N=w.start,F=w.count;for(let z=N,K=N+F;z<K;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let b=new P,v=new P,O=new P,I=new P;function D(U){O.fromBufferAttribute(s,U),I.copy(O);let E=a[U];b.copy(E),b.sub(O.multiplyScalar(O.dot(E))).normalize(),v.crossVectors(I,E);let N=v.dot(c[U])<0?-1:1;o.setXYZW(U,b.x,b.y,b.z,N)}for(let U=0,E=_.length;U<E;++U){let w=_[U],N=w.start,F=w.count;for(let z=N,K=N+F;z<K;z+=3)D(e.getX(z+0)),D(e.getX(z+1)),D(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new P,r=new P,o=new P,a=new P,c=new P,l=new P,h=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),y=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let y=0,g=c.length;y<g;y++){a.isInterleavedBufferAttribute?f=c[y]*a.data.stride+a.offset:f=c[y]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new gt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ud=new Ve,xs=new Ts,Zo=new En,Nd=new P,Ko=new P,Jo=new P,jo=new P,Xc=new P,Qo=new P,Od=new P,ea=new P,$e=class extends Ct{constructor(e=new Dt,t=new Et){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Qo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Xc.fromBufferAttribute(u,e),o?Qo.addScaledVector(Xc,h):Qo.addScaledVector(Xc.sub(t),h))}t.add(Qo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(r),xs.copy(e.ray).recast(e.near),!(Zo.containsPoint(xs.origin)===!1&&(xs.intersectSphere(Zo,Nd)===null||xs.origin.distanceToSquared(Nd)>(e.far-e.near)**2))&&(Ud.copy(r).invert(),xs.copy(e.ray).applyMatrix4(Ud),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let g=d[m],p=o[g.materialIndex],_=Math.max(g.start,f.start),b=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,O=b;v<O;v+=3){let I=a.getX(v),D=a.getX(v+1),U=a.getX(v+2);s=ta(this,p,e,n,l,h,u,I,D,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let g=m,p=y;g<p;g+=3){let _=a.getX(g),b=a.getX(g+1),v=a.getX(g+2);s=ta(this,o,e,n,l,h,u,_,b,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let g=d[m],p=o[g.materialIndex],_=Math.max(g.start,f.start),b=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,O=b;v<O;v+=3){let I=v,D=v+1,U=v+2;s=ta(this,p,e,n,l,h,u,I,D,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let g=m,p=y;g<p;g+=3){let _=g,b=g+1,v=g+2;s=ta(this,o,e,n,l,h,u,_,b,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};je=class i extends Dt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(u,2));function m(y,g,p,_,b,v,O,I,D,U,E){let w=v/D,N=O/U,F=v/2,z=O/2,K=I/2,j=D+1,J=U+1,ae=0,W=0,x=new P;for(let M=0;M<J;M++){let C=M*N-z;for(let V=0;V<j;V++){let ce=V*w-F;x[y]=ce*_,x[g]=C*b,x[p]=K,l.push(x.x,x.y,x.z),x[y]=0,x[g]=0,x[p]=I>0?1:-1,h.push(x.x,x.y,x.z),u.push(V/D),u.push(1-M/U),ae+=1}}for(let M=0;M<U;M++)for(let C=0;C<D;C++){let V=d+C+j*M,ce=d+C+j*(M+1),G=d+(C+1)+j*(M+1),Y=d+(C+1)+j*M;c.push(V,ce,Y),c.push(ce,G,Y),W+=6}a.addGroup(f,W,E),f+=W,d+=ae}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};J0={clone:br,merge:sn},j0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Q0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends on{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=j0,this.fragmentShader=Q0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=br(e.uniforms),this.uniformsGroups=K0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ca=class extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=wi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Wi=new P,Fd=new ge,Bd=new ge,Ft=class extends Ca{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Mr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(co*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mr*2*Math.atan(Math.tan(co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z)}getViewSize(e,t){return this.getViewBounds(e,Fd,Bd),t.subVectors(Bd,Fd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(co*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qs=-90,er=1,Zl=class extends Ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ft(Qs,er,e,t);s.layers=this.layers,this.add(s);let r=new Ft(Qs,er,e,t);r.layers=this.layers,this.add(r);let o=new Ft(Qs,er,e,t);o.layers=this.layers,this.add(o);let a=new Ft(Qs,er,e,t);a.layers=this.layers,this.add(a);let c=new Ft(Qs,er,e,t);c.layers=this.layers,this.add(c);let l=new Ft(Qs,er,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===wi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ea)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ia=class extends Wt{constructor(e,t,n,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:mr,super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Kl=class extends Ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ia(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:dn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new je(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:$i});r.uniforms.tEquirect.value=t;let o=new $e(s,r),a=t.minFilter;return t.minFilter===ii&&(t.minFilter=dn),new Zl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},qc=new P,eg=new P,tg=new Ke,Mi=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=qc.subVectors(n,t).cross(eg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(qc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||tg.getNormalMatrix(e),s=this.coplanarPoint(qc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},_s=new En,na=new P,xo=class{constructor(e=new Mi,t=new Mi,n=new Mi,s=new Mi,r=new Mi,o=new Mi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wi){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],m=s[9],y=s[10],g=s[11],p=s[12],_=s[13],b=s[14],v=s[15];if(n[0].setComponents(c-r,d-l,g-f,v-p).normalize(),n[1].setComponents(c+r,d+l,g+f,v+p).normalize(),n[2].setComponents(c+o,d+h,g+m,v+_).normalize(),n[3].setComponents(c-o,d-h,g-m,v-_).normalize(),n[4].setComponents(c-a,d-u,g-y,v-b).normalize(),t===wi)n[5].setComponents(c+a,d+u,g+y,v+b).normalize();else if(t===Ea)n[5].setComponents(a,u,y,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(e){return _s.center.set(0,0,0),_s.radius=.7071067811865476,_s.applyMatrix4(e.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(na.x=s.normal.x>0?e.max.x:e.min.x,na.y=s.normal.y>0?e.max.y:e.min.y,na.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(na)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};qt=class i extends Dt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,f=[],m=[],y=[],g=[];for(let p=0;p<h;p++){let _=p*d-o;for(let b=0;b<l;b++){let v=b*u-r;m.push(v,-_,0),y.push(0,0,1),g.push(b/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let b=_+l*p,v=_+l*(p+1),O=_+1+l*(p+1),I=_+1+l*p;f.push(b,v,I),f.push(v,O,I)}this.setIndex(f),this.setAttribute("position",new it(m,3)),this.setAttribute("normal",new it(y,3)),this.setAttribute("uv",new it(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ig=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sg=`#ifdef USE_ALPHAHASH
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
#endif`,rg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,og=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ag=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lg=`#ifdef USE_AOMAP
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
#endif`,hg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ug=`#ifdef USE_BATCHING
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
#endif`,dg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gg=`#ifdef USE_IRIDESCENCE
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
#endif`,yg=`#ifdef USE_BUMPMAP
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
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Eg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tg=`#define PI 3.141592653589793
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
} // validated`,Ag=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rg=`vec3 transformedNormal = objectNormal;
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
#endif`,Cg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ig=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ug=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ng=`#ifdef USE_ENVMAP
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
#endif`,Og=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fg=`#ifdef USE_ENVMAP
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
#endif`,Bg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kg=`#ifdef USE_ENVMAP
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
#endif`,Hg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wg=`#ifdef USE_GRADIENTMAP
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
}`,Xg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$g=`uniform bool receiveShadow;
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
#endif`,Zg=`#ifdef USE_ENVMAP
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
#endif`,Kg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ey=`PhysicalMaterial material;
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
#endif`,ty=`struct PhysicalMaterial {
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
}`,ny=`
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
#endif`,iy=`#if defined( RE_IndirectDiffuse )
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
#endif`,sy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ry=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,oy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ay=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ly=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,uy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dy=`#if defined( USE_POINTS_UV )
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
#endif`,fy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,py=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,my=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xy=`#ifdef USE_MORPHTARGETS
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
#endif`,_y=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,My=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,by=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ey=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sy=`#ifdef USE_NORMALMAP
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
#endif`,Ty=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ay=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ry=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Iy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Py=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ly=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Uy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ny=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Oy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,By=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ky=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zy=`float getShadowMask() {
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
}`,Gy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vy=`#ifdef USE_SKINNING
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
#endif`,Wy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xy=`#ifdef USE_SKINNING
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
#endif`,qy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$y=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ky=`#ifdef USE_TRANSMISSION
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
#endif`,Jy=`#ifdef USE_TRANSMISSION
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
#endif`,jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ix=`uniform sampler2D t2D;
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
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ax=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cx=`#include <common>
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
}`,lx=`#if DEPTH_PACKING == 3200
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
}`,hx=`#define DISTANCE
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
}`,ux=`#define DISTANCE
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
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,px=`uniform float scale;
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
}`,mx=`uniform vec3 diffuse;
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
}`,gx=`#include <common>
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
}`,yx=`uniform vec3 diffuse;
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
}`,xx=`#define LAMBERT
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
}`,_x=`#define LAMBERT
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
}`,vx=`#define MATCAP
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
}`,Mx=`#define MATCAP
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
}`,bx=`#define NORMAL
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
}`,wx=`#define NORMAL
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
}`,Ex=`#define PHONG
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
}`,Sx=`#define PHONG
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
}`,Tx=`#define STANDARD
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
}`,Ax=`#define STANDARD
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
}`,Rx=`#define TOON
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
}`,Cx=`#define TOON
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
}`,Ix=`uniform float size;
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
}`,Px=`uniform vec3 diffuse;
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
}`,Lx=`#include <common>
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
}`,Dx=`uniform vec3 color;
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
}`,Ux=`uniform float rotation;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:ig,alphahash_pars_fragment:sg,alphamap_fragment:rg,alphamap_pars_fragment:og,alphatest_fragment:ag,alphatest_pars_fragment:cg,aomap_fragment:lg,aomap_pars_fragment:hg,batching_pars_vertex:ug,batching_vertex:dg,begin_vertex:fg,beginnormal_vertex:pg,bsdfs:mg,iridescence_fragment:gg,bumpmap_pars_fragment:yg,clipping_planes_fragment:xg,clipping_planes_pars_fragment:_g,clipping_planes_pars_vertex:vg,clipping_planes_vertex:Mg,color_fragment:bg,color_pars_fragment:wg,color_pars_vertex:Eg,color_vertex:Sg,common:Tg,cube_uv_reflection_fragment:Ag,defaultnormal_vertex:Rg,displacementmap_pars_vertex:Cg,displacementmap_vertex:Ig,emissivemap_fragment:Pg,emissivemap_pars_fragment:Lg,colorspace_fragment:Dg,colorspace_pars_fragment:Ug,envmap_fragment:Ng,envmap_common_pars_fragment:Og,envmap_pars_fragment:Fg,envmap_pars_vertex:Bg,envmap_physical_pars_fragment:Zg,envmap_vertex:kg,fog_vertex:Hg,fog_pars_vertex:zg,fog_fragment:Gg,fog_pars_fragment:Vg,gradientmap_pars_fragment:Wg,lightmap_pars_fragment:Xg,lights_lambert_fragment:qg,lights_lambert_pars_fragment:Yg,lights_pars_begin:$g,lights_toon_fragment:Kg,lights_toon_pars_fragment:Jg,lights_phong_fragment:jg,lights_phong_pars_fragment:Qg,lights_physical_fragment:ey,lights_physical_pars_fragment:ty,lights_fragment_begin:ny,lights_fragment_maps:iy,lights_fragment_end:sy,logdepthbuf_fragment:ry,logdepthbuf_pars_fragment:oy,logdepthbuf_pars_vertex:ay,logdepthbuf_vertex:cy,map_fragment:ly,map_pars_fragment:hy,map_particle_fragment:uy,map_particle_pars_fragment:dy,metalnessmap_fragment:fy,metalnessmap_pars_fragment:py,morphinstance_vertex:my,morphcolor_vertex:gy,morphnormal_vertex:yy,morphtarget_pars_vertex:xy,morphtarget_vertex:_y,normal_fragment_begin:vy,normal_fragment_maps:My,normal_pars_fragment:by,normal_pars_vertex:wy,normal_vertex:Ey,normalmap_pars_fragment:Sy,clearcoat_normal_fragment_begin:Ty,clearcoat_normal_fragment_maps:Ay,clearcoat_pars_fragment:Ry,iridescence_pars_fragment:Cy,opaque_fragment:Iy,packing:Py,premultiplied_alpha_fragment:Ly,project_vertex:Dy,dithering_fragment:Uy,dithering_pars_fragment:Ny,roughnessmap_fragment:Oy,roughnessmap_pars_fragment:Fy,shadowmap_pars_fragment:By,shadowmap_pars_vertex:ky,shadowmap_vertex:Hy,shadowmask_pars_fragment:zy,skinbase_vertex:Gy,skinning_pars_vertex:Vy,skinning_vertex:Wy,skinnormal_vertex:Xy,specularmap_fragment:qy,specularmap_pars_fragment:Yy,tonemapping_fragment:$y,tonemapping_pars_fragment:Zy,transmission_fragment:Ky,transmission_pars_fragment:Jy,uv_pars_fragment:jy,uv_pars_vertex:Qy,uv_vertex:ex,worldpos_vertex:tx,background_vert:nx,background_frag:ix,backgroundCube_vert:sx,backgroundCube_frag:rx,cube_vert:ox,cube_frag:ax,depth_vert:cx,depth_frag:lx,distanceRGBA_vert:hx,distanceRGBA_frag:ux,equirect_vert:dx,equirect_frag:fx,linedashed_vert:px,linedashed_frag:mx,meshbasic_vert:gx,meshbasic_frag:yx,meshlambert_vert:xx,meshlambert_frag:_x,meshmatcap_vert:vx,meshmatcap_frag:Mx,meshnormal_vert:bx,meshnormal_frag:wx,meshphong_vert:Ex,meshphong_frag:Sx,meshphysical_vert:Tx,meshphysical_frag:Ax,meshtoon_vert:Rx,meshtoon_frag:Cx,points_vert:Ix,points_frag:Px,shadow_vert:Lx,shadow_frag:Dx,sprite_vert:Ux,sprite_frag:Nx},Ce={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},ni={basic:{uniforms:sn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:sn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Se(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:sn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:sn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:sn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Se(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:sn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:sn([Ce.points,Ce.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:sn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:sn([Ce.common,Ce.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:sn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:sn([Ce.sprite,Ce.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:sn([Ce.common,Ce.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:sn([Ce.lights,Ce.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};ni.physical={uniforms:sn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};ia={r:0,b:0,g:0},vs=new jt,Ox=new Ve;wr=class extends Ca{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cr=4,kd=[.125,.215,.35,.446,.526,.582],Es=20,Yc=new wr,Hd=new Se,$c=null,Zc=0,Kc=0,Jc=!1,bs=(1+Math.sqrt(5))/2,tr=1/bs,zd=[new P(-bs,tr,0),new P(bs,tr,0),new P(-tr,0,bs),new P(tr,0,bs),new P(0,bs,-tr),new P(0,bs,tr),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Pa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){$c=this._renderer.getRenderTarget(),Zc=this._renderer.getActiveCubeFace(),Kc=this._renderer.getActiveMipmapLevel(),Jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget($c,Zc,Kc),this._renderer.xr.enabled=Jc,e.scissorTest=!1,sa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===mr||e.mapping===gr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),$c=this._renderer.getRenderTarget(),Zc=this._renderer.getActiveCubeFace(),Kc=this._renderer.getActiveMipmapLevel(),Jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:Po,format:Ln,colorSpace:Qt,depthBuffer:!1},s=Gd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vx(r)),this._blurMaterial=Wx(r,e,t)}return s}_compileMaterial(e){let t=new $e(this._lodPlanes[0],e);this._renderer.compile(t,Yc)}_sceneToCubeUV(e,t,n,s){let a=new Ft(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Hd),h.toneMapping=Zi,h.autoClear=!1;let f=new Et({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),m=new $e(new je,f),y=!1,g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,y=!0):(f.color.copy(Hd),y=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):_===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let b=this._cubeSize;sa(s,_*b,p>2?b:0,b,b),h.setRenderTarget(s),y&&h.render(m,a),h.render(e,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===mr||e.mapping===gr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new $e(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;sa(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Yc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=zd[(s-r-1)%zd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $e(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Es-1),y=r/m,g=isFinite(r)?1+Math.floor(h*y):Es;g>Es&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Es}`);let p=[],_=0;for(let D=0;D<Es;++D){let U=D/y,E=Math.exp(-U*U/2);p.push(E),D===0?_+=E:D<g&&(_+=2*E)}for(let D=0;D<p.length;D++)p[D]=p[D]/_;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=m,d.mipInt.value=b-n;let v=this._sizeLods[s],O=3*v*(s>b-cr?s-b+cr:0),I=4*(this._cubeSize-v);sa(t,O,I,3*v,2*v),c.setRenderTarget(t),c.render(u,Yc)}};La=class extends Wt{constructor(e,t,n,s,r,o,a,c,l,h=ur){if(h!==ur&&h!==xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ur&&(n=Ss),n===void 0&&h===xr&&(n=yr),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Jt,this.minFilter=c!==void 0?c:Jt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Qf=new Wt,Xd=new La(1,1),ep=new Ta,tp=new $l,np=new Ia,qd=[],Yd=[],$d=new Float32Array(16),Zd=new Float32Array(9),Kd=new Float32Array(4);Jl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=y_(t.type)}},jl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=F_(t.type)}},Ql=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},jc=/(\w+)(\])?(\[|\.)?/g;fr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);B_(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};k_=37297,H_=0;Qd=new Ke;ra=new P;Z_=/^[ \t]*#include +<([\w\d./]+)>/gm;K_=new Map;j_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;ov=0,th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new nh(e),t.set(e,n)),n}},nh=class{constructor(e){this.id=ov++,this.code=e,this.usedTimes=0}};fv=0;ih=class extends on{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=c0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sh=class extends on{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},yv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xv=`uniform sampler2D shadow_pass;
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
}`;vv={[hl]:ul,[dl]:ml,[fl]:gl,[pr]:pl,[ul]:hl,[ml]:dl,[gl]:fl,[pl]:pr};rh=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},nt=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sv={type:"move"},ho=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),p=this._getHandJoint(l,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Tv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Av=`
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

}`,oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Wt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mn({vertexShader:Tv,fragmentShader:Av,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new qt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ah=class extends Ji{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,y=new oh,g=t.getContextAttributes(),p=null,_=null,b=[],v=[],O=new ge,I=null,D=new Ft;D.viewport=new ht;let U=new Ft;U.viewport=new ht;let E=[D,U],w=new rh,N=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Y=b[G];return Y===void 0&&(Y=new ho,b[G]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(G){let Y=b[G];return Y===void 0&&(Y=new ho,b[G]=Y),Y.getGripSpace()},this.getHand=function(G){let Y=b[G];return Y===void 0&&(Y=new ho,b[G]=Y),Y.getHandSpace()};function z(G){let Y=v.indexOf(G.inputSource);if(Y===-1)return;let se=b[Y];se!==void 0&&(se.update(G.inputSource,G.frame,l||o),se.dispatchEvent({type:G.type,data:G.inputSource}))}function K(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",j);for(let G=0;G<b.length;G++){let Y=v[G];Y!==null&&(v[G]=null,b[G].disconnect(Y))}N=null,F=null,y.reset(),e.setRenderTarget(p),f=null,d=null,u=null,s=null,_=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",K),s.addEventListener("inputsourceschange",j),g.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(O),s.renderState.layers===void 0){let Y={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Y),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Ti(f.framebufferWidth,f.framebufferHeight,{format:Ln,type:Si,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let Y=null,se=null,te=null;g.depth&&(te=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=g.stencil?xr:ur,se=g.stencil?yr:Ss);let _e={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(_e),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Ti(d.textureWidth,d.textureHeight,{format:Ln,type:Si,depthTexture:new La(d.textureWidth,d.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ce.setContext(s),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function j(G){for(let Y=0;Y<G.removed.length;Y++){let se=G.removed[Y],te=v.indexOf(se);te>=0&&(v[te]=null,b[te].disconnect(se))}for(let Y=0;Y<G.added.length;Y++){let se=G.added[Y],te=v.indexOf(se);if(te===-1){for(let Te=0;Te<b.length;Te++)if(Te>=v.length){v.push(se),te=Te;break}else if(v[Te]===null){v[Te]=se,te=Te;break}if(te===-1)break}let _e=b[te];_e&&_e.connect(se)}}let J=new P,ae=new P;function W(G,Y,se){J.setFromMatrixPosition(Y.matrixWorld),ae.setFromMatrixPosition(se.matrixWorld);let te=J.distanceTo(ae),_e=Y.projectionMatrix.elements,Te=se.projectionMatrix.elements,we=_e[14]/(_e[10]-1),Ye=_e[14]/(_e[10]+1),ee=(_e[9]+1)/_e[5],ue=(_e[9]-1)/_e[5],L=(_e[8]-1)/_e[0],Re=(Te[8]+1)/Te[0],xe=we*L,Ie=we*Re,be=te/(-L+Re),Me=be*-L;if(Y.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Me),G.translateZ(be),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),_e[10]===-1)G.projectionMatrix.copy(Y.projectionMatrix),G.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let Pe=we+be,R=Ye+be,S=xe-Me,T=Ie+(te-Me),X=ee*Ye/R*Pe,k=ue*Ye/R*Pe;G.projectionMatrix.makePerspective(S,T,X,k,Pe,R),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function x(G,Y){Y===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Y.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let Y=G.near,se=G.far;y.texture!==null&&(y.depthNear>0&&(Y=y.depthNear),y.depthFar>0&&(se=y.depthFar)),w.near=U.near=D.near=Y,w.far=U.far=D.far=se,(N!==w.near||F!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),N=w.near,F=w.far),D.layers.mask=G.layers.mask|2,U.layers.mask=G.layers.mask|4,w.layers.mask=D.layers.mask|U.layers.mask;let te=G.parent,_e=w.cameras;x(w,te);for(let Te=0;Te<_e.length;Te++)x(_e[Te],te);_e.length===2?W(w,D,U):w.projectionMatrix.copy(D.projectionMatrix),M(G,w,te)};function M(G,Y,se){se===null?G.matrix.copy(Y.matrixWorld):(G.matrix.copy(se.matrixWorld),G.matrix.invert(),G.matrix.multiply(Y.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(Y.projectionMatrix),G.projectionMatrixInverse.copy(Y.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Mr*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(G){c=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(w)};let C=null;function V(G,Y){if(h=Y.getViewerPose(l||o),m=Y,h!==null){let se=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let te=!1;se.length!==w.cameras.length&&(w.cameras.length=0,te=!0);for(let Te=0;Te<se.length;Te++){let we=se[Te],Ye=null;if(f!==null)Ye=f.getViewport(we);else{let ue=u.getViewSubImage(d,we);Ye=ue.viewport,Te===0&&(e.setRenderTargetTextures(_,ue.colorTexture,d.ignoreDepthValues?void 0:ue.depthStencilTexture),e.setRenderTarget(_))}let ee=E[Te];ee===void 0&&(ee=new Ft,ee.layers.enable(Te),ee.viewport=new ht,E[Te]=ee),ee.matrix.fromArray(we.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(we.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),Te===0&&(w.matrix.copy(ee.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),te===!0&&w.cameras.push(ee)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")){let Te=u.getDepthInformation(se[0]);Te&&Te.isValid&&Te.texture&&y.init(e,Te,s.renderState)}}for(let se=0;se<b.length;se++){let te=v[se],_e=b[se];te!==null&&_e!==void 0&&_e.update(te,Y,l||o)}C&&C(G,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),m=null}let ce=new jf;ce.setAnimationLoop(V),this.setAnimationLoop=function(G){C=G},this.dispose=function(){}}},Ms=new jt,Rv=new Ve;_o=class{constructor(e={}){let{canvas:t=U0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),y=new Int32Array(4),g=null,p=null,_=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=at,this.toneMapping=Zi,this.toneMappingExposure=1;let v=this,O=!1,I=0,D=0,U=null,E=-1,w=null,N=new ht,F=new ht,z=null,K=new Se(0),j=0,J=t.width,ae=t.height,W=1,x=null,M=null,C=new ht(0,0,J,ae),V=new ht(0,0,J,ae),ce=!1,G=new xo,Y=!1,se=!1,te=new Ve,_e=new Ve,Te=new P,we=new ht,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function ue(){return U===null?W:1}let L=n;function Re(A,$){return t.getContext(A,$)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ih}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",De,!1),L===null){let $="webgl2";if(L=Re($,A),L===null)throw Re($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let xe,Ie,be,Me,Pe,R,S,T,X,k,B,Q,re,H,fe,ne,ye,me,he,de,ke,Xe,xt,q;function Le(){xe=new qx(L),xe.init(),Xe=new Ev(L,xe),Ie=new Hx(L,xe,e,Xe),be=new Mv(L,xe),Ie.reverseDepthBuffer&&d&&be.buffers.depth.setReversed(!0),Me=new Zx(L),Pe=new cv,R=new wv(L,xe,be,Pe,Ie,Xe,Me),S=new Gx(v),T=new Xx(v),X=new ng(L),xt=new Bx(L,X),k=new Yx(L,X,Me,xt),B=new Jx(L,k,X,Me),he=new Kx(L,Ie,R),ne=new zx(Pe),Q=new av(v,S,T,xe,Ie,xt,ne),re=new Cv(v,Pe),H=new hv,fe=new gv(xe),me=new Fx(v,S,T,be,B,f,c),ye=new _v(v,B,Ie),q=new Iv(L,Me,Ie,be),de=new kx(L,xe,Me),ke=new $x(L,xe,Me),Me.programs=Q.programs,v.capabilities=Ie,v.extensions=xe,v.properties=Pe,v.renderLists=H,v.shadowMap=ye,v.state=be,v.info=Me}Le();let le=new ah(v,L);this.xr=le,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let A=xe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=xe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(A){A!==void 0&&(W=A,this.setSize(J,ae,!1))},this.getSize=function(A){return A.set(J,ae)},this.setSize=function(A,$,ie=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=A,ae=$,t.width=Math.floor(A*W),t.height=Math.floor($*W),ie===!0&&(t.style.width=A+"px",t.style.height=$+"px"),this.setViewport(0,0,A,$)},this.getDrawingBufferSize=function(A){return A.set(J*W,ae*W).floor()},this.setDrawingBufferSize=function(A,$,ie){J=A,ae=$,W=ie,t.width=Math.floor(A*ie),t.height=Math.floor($*ie),this.setViewport(0,0,A,$)},this.getCurrentViewport=function(A){return A.copy(N)},this.getViewport=function(A){return A.copy(C)},this.setViewport=function(A,$,ie,oe){A.isVector4?C.set(A.x,A.y,A.z,A.w):C.set(A,$,ie,oe),be.viewport(N.copy(C).multiplyScalar(W).round())},this.getScissor=function(A){return A.copy(V)},this.setScissor=function(A,$,ie,oe){A.isVector4?V.set(A.x,A.y,A.z,A.w):V.set(A,$,ie,oe),be.scissor(F.copy(V).multiplyScalar(W).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(A){be.setScissorTest(ce=A)},this.setOpaqueSort=function(A){x=A},this.setTransparentSort=function(A){M=A},this.getClearColor=function(A){return A.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor.apply(me,arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha.apply(me,arguments)},this.clear=function(A=!0,$=!0,ie=!0){let oe=0;if(A){let Z=!1;if(U!==null){let Ee=U.texture.format;Z=Ee===zh||Ee===Hh||Ee===kh}if(Z){let Ee=U.texture.type,Ue=Ee===Si||Ee===Ss||Ee===mo||Ee===yr||Ee===Oh||Ee===Fh,Oe=me.getClearColor(),Fe=me.getClearAlpha(),Ze=Oe.r,et=Oe.g,Be=Oe.b;Ue?(m[0]=Ze,m[1]=et,m[2]=Be,m[3]=Fe,L.clearBufferuiv(L.COLOR,0,m)):(y[0]=Ze,y[1]=et,y[2]=Be,y[3]=Fe,L.clearBufferiv(L.COLOR,0,y))}else oe|=L.COLOR_BUFFER_BIT}$&&(oe|=L.DEPTH_BUFFER_BIT),ie&&(oe|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",De,!1),H.dispose(),fe.dispose(),Pe.dispose(),S.dispose(),T.dispose(),B.dispose(),xt.dispose(),q.dispose(),Q.dispose(),le.dispose(),le.removeEventListener("sessionstart",ed),le.removeEventListener("sessionend",td),ms.stop()};function pe(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;let A=Me.autoReset,$=ye.enabled,ie=ye.autoUpdate,oe=ye.needsUpdate,Z=ye.type;Le(),Me.autoReset=A,ye.enabled=$,ye.autoUpdate=ie,ye.needsUpdate=oe,ye.type=Z}function De(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Qe(A){let $=A.target;$.removeEventListener("dispose",Qe),Ut($)}function Ut(A){$t(A),Pe.remove(A)}function $t(A){let $=Pe.get(A).programs;$!==void 0&&($.forEach(function(ie){Q.releaseProgram(ie)}),A.isShaderMaterial&&Q.releaseShaderCache(A))}this.renderBufferDirect=function(A,$,ie,oe,Z,Ee){$===null&&($=Ye);let Ue=Z.isMesh&&Z.matrixWorld.determinant()<0,Oe=Cm(A,$,ie,oe,Z);be.setMaterial(oe,Ue);let Fe=ie.index,Ze=1;if(oe.wireframe===!0){if(Fe=k.getWireframeAttribute(ie),Fe===void 0)return;Ze=2}let et=ie.drawRange,Be=ie.attributes.position,ct=et.start*Ze,bt=(et.start+et.count)*Ze;Ee!==null&&(ct=Math.max(ct,Ee.start*Ze),bt=Math.min(bt,(Ee.start+Ee.count)*Ze)),Fe!==null?(ct=Math.max(ct,0),bt=Math.min(bt,Fe.count)):Be!=null&&(ct=Math.max(ct,0),bt=Math.min(bt,Be.count));let St=bt-ct;if(St<0||St===1/0)return;xt.setup(Z,oe,Oe,ie,Fe);let un,dt=de;if(Fe!==null&&(un=X.get(Fe),dt=ke,dt.setIndex(un)),Z.isMesh)oe.wireframe===!0?(be.setLineWidth(oe.wireframeLinewidth*ue()),dt.setMode(L.LINES)):dt.setMode(L.TRIANGLES);else if(Z.isLine){let He=oe.linewidth;He===void 0&&(He=1),be.setLineWidth(He*ue()),Z.isLineSegments?dt.setMode(L.LINES):Z.isLineLoop?dt.setMode(L.LINE_LOOP):dt.setMode(L.LINE_STRIP)}else Z.isPoints?dt.setMode(L.POINTS):Z.isSprite&&dt.setMode(L.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)dt.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(xe.get("WEBGL_multi_draw"))dt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let He=Z._multiDrawStarts,fi=Z._multiDrawCounts,ft=Z._multiDrawCount,Gn=Fe?X.get(Fe).bytesPerElement:1,zs=Pe.get(oe).currentProgram.getUniforms();for(let Mn=0;Mn<ft;Mn++)zs.setValue(L,"_gl_DrawID",Mn),dt.render(He[Mn]/Gn,fi[Mn])}else if(Z.isInstancedMesh)dt.renderInstances(ct,St,Z.count);else if(ie.isInstancedBufferGeometry){let He=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,fi=Math.min(ie.instanceCount,He);dt.renderInstances(ct,St,fi)}else dt.render(ct,St)};function pt(A,$,ie){A.transparent===!0&&A.side===Rt&&A.forceSinglePass===!1?(A.side=fn,A.needsUpdate=!0,ko(A,$,ie),A.side=si,A.needsUpdate=!0,ko(A,$,ie),A.side=Rt):ko(A,$,ie)}this.compile=function(A,$,ie=null){ie===null&&(ie=A),p=fe.get(ie),p.init($),b.push(p),ie.traverseVisible(function(Z){Z.isLight&&Z.layers.test($.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),A!==ie&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test($.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),p.setupLights();let oe=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Ee=Z.material;if(Ee)if(Array.isArray(Ee))for(let Ue=0;Ue<Ee.length;Ue++){let Oe=Ee[Ue];pt(Oe,ie,Z),oe.add(Oe)}else pt(Ee,ie,Z),oe.add(Ee)}),b.pop(),p=null,oe},this.compileAsync=function(A,$,ie=null){let oe=this.compile(A,$,ie);return new Promise(Z=>{function Ee(){if(oe.forEach(function(Ue){Pe.get(Ue).currentProgram.isReady()&&oe.delete(Ue)}),oe.size===0){Z(A);return}setTimeout(Ee,10)}xe.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let zn=null;function di(A){zn&&zn(A)}function ed(){ms.stop()}function td(){ms.start()}let ms=new jf;ms.setAnimationLoop(di),typeof self<"u"&&ms.setContext(self),this.setAnimationLoop=function(A){zn=A,le.setAnimationLoop(A),A===null?ms.stop():ms.start()},le.addEventListener("sessionstart",ed),le.addEventListener("sessionend",td),this.render=function(A,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera($),$=le.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,$,U),p=fe.get(A,b.length),p.init($),b.push(p),_e.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),G.setFromProjectionMatrix(_e),se=this.localClippingEnabled,Y=ne.init(this.clippingPlanes,se),g=H.get(A,_.length),g.init(),_.push(g),le.enabled===!0&&le.isPresenting===!0){let Ee=v.xr.getDepthSensingMesh();Ee!==null&&Sc(Ee,$,-1/0,v.sortObjects)}Sc(A,$,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(x,M),ee=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,ee&&me.addToRenderList(g,A),this.info.render.frame++,Y===!0&&ne.beginShadows();let ie=p.state.shadowsArray;ye.render(ie,A,$),Y===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let oe=g.opaque,Z=g.transmissive;if(p.setupLights(),$.isArrayCamera){let Ee=$.cameras;if(Z.length>0)for(let Ue=0,Oe=Ee.length;Ue<Oe;Ue++){let Fe=Ee[Ue];id(oe,Z,A,Fe)}ee&&me.render(A);for(let Ue=0,Oe=Ee.length;Ue<Oe;Ue++){let Fe=Ee[Ue];nd(g,A,Fe,Fe.viewport)}}else Z.length>0&&id(oe,Z,A,$),ee&&me.render(A),nd(g,A,$);U!==null&&(R.updateMultisampleRenderTarget(U),R.updateRenderTargetMipmap(U)),A.isScene===!0&&A.onAfterRender(v,A,$),xt.resetDefaultState(),E=-1,w=null,b.pop(),b.length>0?(p=b[b.length-1],Y===!0&&ne.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Sc(A,$,ie,oe){if(A.visible===!1)return;if(A.layers.test($.layers)){if(A.isGroup)ie=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update($);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||G.intersectsSprite(A)){oe&&we.setFromMatrixPosition(A.matrixWorld).applyMatrix4(_e);let Ue=B.update(A),Oe=A.material;Oe.visible&&g.push(A,Ue,Oe,ie,we.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||G.intersectsObject(A))){let Ue=B.update(A),Oe=A.material;if(oe&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),we.copy(A.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),we.copy(Ue.boundingSphere.center)),we.applyMatrix4(A.matrixWorld).applyMatrix4(_e)),Array.isArray(Oe)){let Fe=Ue.groups;for(let Ze=0,et=Fe.length;Ze<et;Ze++){let Be=Fe[Ze],ct=Oe[Be.materialIndex];ct&&ct.visible&&g.push(A,Ue,ct,ie,we.z,Be)}}else Oe.visible&&g.push(A,Ue,Oe,ie,we.z,null)}}let Ee=A.children;for(let Ue=0,Oe=Ee.length;Ue<Oe;Ue++)Sc(Ee[Ue],$,ie,oe)}function nd(A,$,ie,oe){let Z=A.opaque,Ee=A.transmissive,Ue=A.transparent;p.setupLightsView(ie),Y===!0&&ne.setGlobalState(v.clippingPlanes,ie),oe&&be.viewport(N.copy(oe)),Z.length>0&&Bo(Z,$,ie),Ee.length>0&&Bo(Ee,$,ie),Ue.length>0&&Bo(Ue,$,ie),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function id(A,$,ie,oe){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[oe.id]===void 0&&(p.state.transmissionRenderTarget[oe.id]=new Ti(1,1,{generateMipmaps:!0,type:xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float")?Po:Si,minFilter:ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));let Ee=p.state.transmissionRenderTarget[oe.id],Ue=oe.viewport||N;Ee.setSize(Ue.z,Ue.w);let Oe=v.getRenderTarget();v.setRenderTarget(Ee),v.getClearColor(K),j=v.getClearAlpha(),j<1&&v.setClearColor(16777215,.5),v.clear(),ee&&me.render(ie);let Fe=v.toneMapping;v.toneMapping=Zi;let Ze=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),p.setupLightsView(oe),Y===!0&&ne.setGlobalState(v.clippingPlanes,oe),Bo(A,ie,oe),R.updateMultisampleRenderTarget(Ee),R.updateRenderTargetMipmap(Ee),xe.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let Be=0,ct=$.length;Be<ct;Be++){let bt=$[Be],St=bt.object,un=bt.geometry,dt=bt.material,He=bt.group;if(dt.side===Rt&&St.layers.test(oe.layers)){let fi=dt.side;dt.side=fn,dt.needsUpdate=!0,sd(St,ie,oe,un,dt,He),dt.side=fi,dt.needsUpdate=!0,et=!0}}et===!0&&(R.updateMultisampleRenderTarget(Ee),R.updateRenderTargetMipmap(Ee))}v.setRenderTarget(Oe),v.setClearColor(K,j),Ze!==void 0&&(oe.viewport=Ze),v.toneMapping=Fe}function Bo(A,$,ie){let oe=$.isScene===!0?$.overrideMaterial:null;for(let Z=0,Ee=A.length;Z<Ee;Z++){let Ue=A[Z],Oe=Ue.object,Fe=Ue.geometry,Ze=oe===null?Ue.material:oe,et=Ue.group;Oe.layers.test(ie.layers)&&sd(Oe,$,ie,Fe,Ze,et)}}function sd(A,$,ie,oe,Z,Ee){A.onBeforeRender(v,$,ie,oe,Z,Ee),A.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(v,$,ie,oe,A,Ee),Z.transparent===!0&&Z.side===Rt&&Z.forceSinglePass===!1?(Z.side=fn,Z.needsUpdate=!0,v.renderBufferDirect(ie,$,oe,Z,A,Ee),Z.side=si,Z.needsUpdate=!0,v.renderBufferDirect(ie,$,oe,Z,A,Ee),Z.side=Rt):v.renderBufferDirect(ie,$,oe,Z,A,Ee),A.onAfterRender(v,$,ie,oe,Z,Ee)}function ko(A,$,ie){$.isScene!==!0&&($=Ye);let oe=Pe.get(A),Z=p.state.lights,Ee=p.state.shadowsArray,Ue=Z.state.version,Oe=Q.getParameters(A,Z.state,Ee,$,ie),Fe=Q.getProgramCacheKey(Oe),Ze=oe.programs;oe.environment=A.isMeshStandardMaterial?$.environment:null,oe.fog=$.fog,oe.envMap=(A.isMeshStandardMaterial?T:S).get(A.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&A.envMap===null?$.environmentRotation:A.envMapRotation,Ze===void 0&&(A.addEventListener("dispose",Qe),Ze=new Map,oe.programs=Ze);let et=Ze.get(Fe);if(et!==void 0){if(oe.currentProgram===et&&oe.lightsStateVersion===Ue)return od(A,Oe),et}else Oe.uniforms=Q.getUniforms(A),A.onBeforeCompile(Oe,v),et=Q.acquireProgram(Oe,Fe),Ze.set(Fe,et),oe.uniforms=Oe.uniforms;let Be=oe.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Be.clippingPlanes=ne.uniform),od(A,Oe),oe.needsLights=Pm(A),oe.lightsStateVersion=Ue,oe.needsLights&&(Be.ambientLightColor.value=Z.state.ambient,Be.lightProbe.value=Z.state.probe,Be.directionalLights.value=Z.state.directional,Be.directionalLightShadows.value=Z.state.directionalShadow,Be.spotLights.value=Z.state.spot,Be.spotLightShadows.value=Z.state.spotShadow,Be.rectAreaLights.value=Z.state.rectArea,Be.ltc_1.value=Z.state.rectAreaLTC1,Be.ltc_2.value=Z.state.rectAreaLTC2,Be.pointLights.value=Z.state.point,Be.pointLightShadows.value=Z.state.pointShadow,Be.hemisphereLights.value=Z.state.hemi,Be.directionalShadowMap.value=Z.state.directionalShadowMap,Be.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Be.spotShadowMap.value=Z.state.spotShadowMap,Be.spotLightMatrix.value=Z.state.spotLightMatrix,Be.spotLightMap.value=Z.state.spotLightMap,Be.pointShadowMap.value=Z.state.pointShadowMap,Be.pointShadowMatrix.value=Z.state.pointShadowMatrix),oe.currentProgram=et,oe.uniformsList=null,et}function rd(A){if(A.uniformsList===null){let $=A.currentProgram.getUniforms();A.uniformsList=fr.seqWithValue($.seq,A.uniforms)}return A.uniformsList}function od(A,$){let ie=Pe.get(A);ie.outputColorSpace=$.outputColorSpace,ie.batching=$.batching,ie.batchingColor=$.batchingColor,ie.instancing=$.instancing,ie.instancingColor=$.instancingColor,ie.instancingMorph=$.instancingMorph,ie.skinning=$.skinning,ie.morphTargets=$.morphTargets,ie.morphNormals=$.morphNormals,ie.morphColors=$.morphColors,ie.morphTargetsCount=$.morphTargetsCount,ie.numClippingPlanes=$.numClippingPlanes,ie.numIntersection=$.numClipIntersection,ie.vertexAlphas=$.vertexAlphas,ie.vertexTangents=$.vertexTangents,ie.toneMapping=$.toneMapping}function Cm(A,$,ie,oe,Z){$.isScene!==!0&&($=Ye),R.resetTextureUnits();let Ee=$.fog,Ue=oe.isMeshStandardMaterial?$.environment:null,Oe=U===null?v.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Qt,Fe=(oe.isMeshStandardMaterial?T:S).get(oe.envMap||Ue),Ze=oe.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,et=!!ie.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),Be=!!ie.morphAttributes.position,ct=!!ie.morphAttributes.normal,bt=!!ie.morphAttributes.color,St=Zi;oe.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(St=v.toneMapping);let un=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,dt=un!==void 0?un.length:0,He=Pe.get(oe),fi=p.state.lights;if(Y===!0&&(se===!0||A!==w)){let In=A===w&&oe.id===E;ne.setState(oe,A,In)}let ft=!1;oe.version===He.__version?(He.needsLights&&He.lightsStateVersion!==fi.state.version||He.outputColorSpace!==Oe||Z.isBatchedMesh&&He.batching===!1||!Z.isBatchedMesh&&He.batching===!0||Z.isBatchedMesh&&He.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&He.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&He.instancing===!1||!Z.isInstancedMesh&&He.instancing===!0||Z.isSkinnedMesh&&He.skinning===!1||!Z.isSkinnedMesh&&He.skinning===!0||Z.isInstancedMesh&&He.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&He.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&He.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&He.instancingMorph===!1&&Z.morphTexture!==null||He.envMap!==Fe||oe.fog===!0&&He.fog!==Ee||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==ne.numPlanes||He.numIntersection!==ne.numIntersection)||He.vertexAlphas!==Ze||He.vertexTangents!==et||He.morphTargets!==Be||He.morphNormals!==ct||He.morphColors!==bt||He.toneMapping!==St||He.morphTargetsCount!==dt)&&(ft=!0):(ft=!0,He.__version=oe.version);let Gn=He.currentProgram;ft===!0&&(Gn=ko(oe,$,Z));let zs=!1,Mn=!1,qr=!1,Tt=Gn.getUniforms(),ti=He.uniforms;if(be.useProgram(Gn.program)&&(zs=!0,Mn=!0,qr=!0),oe.id!==E&&(E=oe.id,Mn=!0),zs||w!==A){be.buffers.depth.getReversed()?(te.copy(A.projectionMatrix),O0(te),F0(te),Tt.setValue(L,"projectionMatrix",te)):Tt.setValue(L,"projectionMatrix",A.projectionMatrix),Tt.setValue(L,"viewMatrix",A.matrixWorldInverse);let Fi=Tt.map.cameraPosition;Fi!==void 0&&Fi.setValue(L,Te.setFromMatrixPosition(A.matrixWorld)),Ie.logarithmicDepthBuffer&&Tt.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&Tt.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),w!==A&&(w=A,Mn=!0,qr=!0)}if(Z.isSkinnedMesh){Tt.setOptional(L,Z,"bindMatrix"),Tt.setOptional(L,Z,"bindMatrixInverse");let In=Z.skeleton;In&&(In.boneTexture===null&&In.computeBoneTexture(),Tt.setValue(L,"boneTexture",In.boneTexture,R))}Z.isBatchedMesh&&(Tt.setOptional(L,Z,"batchingTexture"),Tt.setValue(L,"batchingTexture",Z._matricesTexture,R),Tt.setOptional(L,Z,"batchingIdTexture"),Tt.setValue(L,"batchingIdTexture",Z._indirectTexture,R),Tt.setOptional(L,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Tt.setValue(L,"batchingColorTexture",Z._colorsTexture,R));let Yr=ie.morphAttributes;if((Yr.position!==void 0||Yr.normal!==void 0||Yr.color!==void 0)&&he.update(Z,ie,Gn),(Mn||He.receiveShadow!==Z.receiveShadow)&&(He.receiveShadow=Z.receiveShadow,Tt.setValue(L,"receiveShadow",Z.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(ti.envMap.value=Fe,ti.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&$.environment!==null&&(ti.envMapIntensity.value=$.environmentIntensity),Mn&&(Tt.setValue(L,"toneMappingExposure",v.toneMappingExposure),He.needsLights&&Im(ti,qr),Ee&&oe.fog===!0&&re.refreshFogUniforms(ti,Ee),re.refreshMaterialUniforms(ti,oe,W,ae,p.state.transmissionRenderTarget[A.id]),fr.upload(L,rd(He),ti,R)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(fr.upload(L,rd(He),ti,R),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&Tt.setValue(L,"center",Z.center),Tt.setValue(L,"modelViewMatrix",Z.modelViewMatrix),Tt.setValue(L,"normalMatrix",Z.normalMatrix),Tt.setValue(L,"modelMatrix",Z.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){let In=oe.uniformsGroups;for(let Fi=0,Bi=In.length;Fi<Bi;Fi++){let ad=In[Fi];q.update(ad,Gn),q.bind(ad,Gn)}}return Gn}function Im(A,$){A.ambientLightColor.needsUpdate=$,A.lightProbe.needsUpdate=$,A.directionalLights.needsUpdate=$,A.directionalLightShadows.needsUpdate=$,A.pointLights.needsUpdate=$,A.pointLightShadows.needsUpdate=$,A.spotLights.needsUpdate=$,A.spotLightShadows.needsUpdate=$,A.rectAreaLights.needsUpdate=$,A.hemisphereLights.needsUpdate=$}function Pm(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(A,$,ie){Pe.get(A.texture).__webglTexture=$,Pe.get(A.depthTexture).__webglTexture=ie;let oe=Pe.get(A);oe.__hasExternalTextures=!0,oe.__autoAllocateDepthBuffer=ie===void 0,oe.__autoAllocateDepthBuffer||xe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),oe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,$){let ie=Pe.get(A);ie.__webglFramebuffer=$,ie.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(A,$=0,ie=0){U=A,I=$,D=ie;let oe=!0,Z=null,Ee=!1,Ue=!1;if(A){let Fe=Pe.get(A);if(Fe.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(L.FRAMEBUFFER,null),oe=!1;else if(Fe.__webglFramebuffer===void 0)R.setupRenderTarget(A);else if(Fe.__hasExternalTextures)R.rebindTextures(A,Pe.get(A.texture).__webglTexture,Pe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Be=A.depthTexture;if(Fe.__boundDepthTexture!==Be){if(Be!==null&&Pe.has(Be)&&(A.width!==Be.image.width||A.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(A)}}let Ze=A.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Ue=!0);let et=Pe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(et[$])?Z=et[$][ie]:Z=et[$],Ee=!0):A.samples>0&&R.useMultisampledRTT(A)===!1?Z=Pe.get(A).__webglMultisampledFramebuffer:Array.isArray(et)?Z=et[ie]:Z=et,N.copy(A.viewport),F.copy(A.scissor),z=A.scissorTest}else N.copy(C).multiplyScalar(W).floor(),F.copy(V).multiplyScalar(W).floor(),z=ce;if(be.bindFramebuffer(L.FRAMEBUFFER,Z)&&oe&&be.drawBuffers(A,Z),be.viewport(N),be.scissor(F),be.setScissorTest(z),Ee){let Fe=Pe.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+$,Fe.__webglTexture,ie)}else if(Ue){let Fe=Pe.get(A.texture),Ze=$||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Fe.__webglTexture,ie||0,Ze)}E=-1},this.readRenderTargetPixels=function(A,$,ie,oe,Z,Ee,Ue){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Pe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ue!==void 0&&(Oe=Oe[Ue]),Oe){be.bindFramebuffer(L.FRAMEBUFFER,Oe);try{let Fe=A.texture,Ze=Fe.format,et=Fe.type;if(!Ie.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=A.width-oe&&ie>=0&&ie<=A.height-Z&&L.readPixels($,ie,oe,Z,Xe.convert(Ze),Xe.convert(et),Ee)}finally{let Fe=U!==null?Pe.get(U).__webglFramebuffer:null;be.bindFramebuffer(L.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(A,$,ie,oe,Z,Ee,Ue){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Pe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ue!==void 0&&(Oe=Oe[Ue]),Oe){let Fe=A.texture,Ze=Fe.format,et=Fe.type;if(!Ie.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=A.width-oe&&ie>=0&&ie<=A.height-Z){be.bindFramebuffer(L.FRAMEBUFFER,Oe);let Be=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Be),L.bufferData(L.PIXEL_PACK_BUFFER,Ee.byteLength,L.STREAM_READ),L.readPixels($,ie,oe,Z,Xe.convert(Ze),Xe.convert(et),0);let ct=U!==null?Pe.get(U).__webglFramebuffer:null;be.bindFramebuffer(L.FRAMEBUFFER,ct);let bt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await N0(L,bt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Be),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Ee),L.deleteBuffer(Be),L.deleteSync(bt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,$=null,ie=0){A.isTexture!==!0&&(ro("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,A=arguments[1]);let oe=Math.pow(2,-ie),Z=Math.floor(A.image.width*oe),Ee=Math.floor(A.image.height*oe),Ue=$!==null?$.x:0,Oe=$!==null?$.y:0;R.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,ie,0,0,Ue,Oe,Z,Ee),be.unbindTexture()},this.copyTextureToTexture=function(A,$,ie=null,oe=null,Z=0){A.isTexture!==!0&&(ro("WebGLRenderer: copyTextureToTexture function signature has changed."),oe=arguments[0]||null,A=arguments[1],$=arguments[2],Z=arguments[3]||0,ie=null);let Ee,Ue,Oe,Fe,Ze,et,Be,ct,bt,St=A.isCompressedTexture?A.mipmaps[Z]:A.image;ie!==null?(Ee=ie.max.x-ie.min.x,Ue=ie.max.y-ie.min.y,Oe=ie.isBox3?ie.max.z-ie.min.z:1,Fe=ie.min.x,Ze=ie.min.y,et=ie.isBox3?ie.min.z:0):(Ee=St.width,Ue=St.height,Oe=St.depth||1,Fe=0,Ze=0,et=0),oe!==null?(Be=oe.x,ct=oe.y,bt=oe.z):(Be=0,ct=0,bt=0);let un=Xe.convert($.format),dt=Xe.convert($.type),He;$.isData3DTexture?(R.setTexture3D($,0),He=L.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(R.setTexture2DArray($,0),He=L.TEXTURE_2D_ARRAY):(R.setTexture2D($,0),He=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,$.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,$.unpackAlignment);let fi=L.getParameter(L.UNPACK_ROW_LENGTH),ft=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Gn=L.getParameter(L.UNPACK_SKIP_PIXELS),zs=L.getParameter(L.UNPACK_SKIP_ROWS),Mn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,St.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,St.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Fe),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ze),L.pixelStorei(L.UNPACK_SKIP_IMAGES,et);let qr=A.isDataArrayTexture||A.isData3DTexture,Tt=$.isDataArrayTexture||$.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let ti=Pe.get(A),Yr=Pe.get($),In=Pe.get(ti.__renderTarget),Fi=Pe.get(Yr.__renderTarget);be.bindFramebuffer(L.READ_FRAMEBUFFER,In.__webglFramebuffer),be.bindFramebuffer(L.DRAW_FRAMEBUFFER,Fi.__webglFramebuffer);for(let Bi=0;Bi<Oe;Bi++)qr&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pe.get(A).__webglTexture,Z,et+Bi),A.isDepthTexture?(Tt&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pe.get($).__webglTexture,Z,bt+Bi),L.blitFramebuffer(Fe,Ze,Ee,Ue,Be,ct,Ee,Ue,L.DEPTH_BUFFER_BIT,L.NEAREST)):Tt?L.copyTexSubImage3D(He,Z,Be,ct,bt+Bi,Fe,Ze,Ee,Ue):L.copyTexSubImage2D(He,Z,Be,ct,bt+Bi,Fe,Ze,Ee,Ue);be.bindFramebuffer(L.READ_FRAMEBUFFER,null),be.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Tt?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(He,Z,Be,ct,bt,Ee,Ue,Oe,un,dt,St.data):$.isCompressedArrayTexture?L.compressedTexSubImage3D(He,Z,Be,ct,bt,Ee,Ue,Oe,un,St.data):L.texSubImage3D(He,Z,Be,ct,bt,Ee,Ue,Oe,un,dt,St):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Z,Be,ct,Ee,Ue,un,dt,St.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Z,Be,ct,St.width,St.height,un,St.data):L.texSubImage2D(L.TEXTURE_2D,Z,Be,ct,Ee,Ue,un,dt,St);L.pixelStorei(L.UNPACK_ROW_LENGTH,fi),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ft),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Gn),L.pixelStorei(L.UNPACK_SKIP_ROWS,zs),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Mn),Z===0&&$.generateMipmaps&&L.generateMipmap(He),be.unbindTexture()},this.copyTextureToTexture3D=function(A,$,ie=null,oe=null,Z=0){return A.isTexture!==!0&&(ro("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ie=arguments[0]||null,oe=arguments[1]||null,A=arguments[2],$=arguments[3],Z=arguments[4]||0),ro('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,$,ie,oe,Z)},this.initRenderTarget=function(A){Pe.get(A).__webglFramebuffer===void 0&&R.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?R.setTextureCube(A,0):A.isData3DTexture?R.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?R.setTexture2DArray(A,0):R.setTexture2D(A,0),be.unbindTexture()},this.resetState=function(){I=0,D=0,U=null,be.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}},As=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Se(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Er=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jt,this.environmentIntensity=1,this.environmentRotation=new jt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Sr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xl,this.updateRanges=[],this.version=0,this.uuid=Dn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},nn=new P,Rs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=qn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=qn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=qn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=qn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array),r=mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},vo=class extends on{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jr=new P,ir=new P,sr=new P,rr=new ge,Qr=new ge,ip=new Ve,oa=new P,eo=new P,aa=new P,hf=new ge,Qc=new ge,uf=new ge,Da=class extends Ct{constructor(e=new vo){if(super(),this.isSprite=!0,this.type="Sprite",nr===void 0){nr=new Dt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Sr(t,5);nr.setIndex([0,1,2,0,2,3]),nr.setAttribute("position",new Rs(n,3,0,!1)),nr.setAttribute("uv",new Rs(n,2,3,!1))}this.geometry=nr,this.material=e,this.center=new ge(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ir.setFromMatrixScale(this.matrixWorld),ip.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),sr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ir.multiplyScalar(-sr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ca(oa.set(-.5,-.5,0),sr,o,ir,s,r),ca(eo.set(.5,-.5,0),sr,o,ir,s,r),ca(aa.set(.5,.5,0),sr,o,ir,s,r),hf.set(0,0),Qc.set(1,0),uf.set(1,1);let a=e.ray.intersectTriangle(oa,eo,aa,!1,jr);if(a===null&&(ca(eo.set(-.5,.5,0),sr,o,ir,s,r),Qc.set(0,1),a=e.ray.intersectTriangle(oa,aa,eo,!1,jr),a===null))return;let c=e.ray.origin.distanceTo(jr);c<e.near||c>e.far||t.push({distance:c,point:jr.clone(),uv:qi.getInterpolation(jr,oa,eo,aa,hf,Qc,uf,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};df=new P,ff=new ht,pf=new ht,Pv=new P,mf=new Ve,la=new P,el=new En,gf=new Ve,tl=new Ts,Ua=class extends $e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=dd,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new pn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,la),this.boundingBox.expandByPoint(la)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new En),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,la),this.boundingSphere.expandByPoint(la)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),el.copy(this.boundingSphere),el.applyMatrix4(s),e.ray.intersectsSphere(el)!==!1&&(gf.copy(s).invert(),tl.copy(e.ray).applyMatrix4(gf),!(this.boundingBox!==null&&tl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,tl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===dd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===o0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;ff.fromBufferAttribute(s.attributes.skinIndex,e),pf.fromBufferAttribute(s.attributes.skinWeight,e),df.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=pf.getComponent(r);if(o!==0){let a=ff.getComponent(r);mf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Pv.copy(df).applyMatrix4(mf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Mo=class extends Ct{constructor(){super(),this.isBone=!0,this.type="Bone"}},Na=class extends Wt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Jt,h=Jt,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yf=new Ve,Lv=new Ve,Tr=class i{constructor(e=[],t=[]){this.uuid=Dn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ve;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Lv;yf.multiplyMatrices(a,t[r]),yf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Na(t,e,e,Ln,Yn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Mo),this.bones.push(o),this.boneInverses.push(new Ve().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Cs=class extends gt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},or=new Ve,xf=new Ve,ha=[],_f=new pn,Dv=new Ve,to=new $e,no=new En,ji=class extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Dv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,or),_f.copy(e.boundingBox).applyMatrix4(or),this.boundingBox.union(_f)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new En),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,or),no.copy(e.boundingSphere).applyMatrix4(or),this.boundingSphere.union(no)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(to.geometry=this.geometry,to.material=this.material,to.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),no.copy(this.boundingSphere),no.applyMatrix4(n),e.ray.intersectsSphere(no)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,or),xf.multiplyMatrices(n,or),to.matrixWorld=xf,to.raycast(e,ha);for(let o=0,a=ha.length;o<a;o++){let c=ha[o];c.instanceId=r,c.object=this,t.push(c)}ha.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Na(new Float32Array(s*this.count),s,this.count,Bh,Yn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},bo=class extends on{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Oa=new P,Fa=new P,vf=new Ve,io=new Ts,ua=new En,nl=new P,Mf=new P,Ar=class extends Ct{constructor(e=new Dt,t=new bo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Oa.fromBufferAttribute(t,s-1),Fa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Oa.distanceTo(Fa);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(s),ua.radius+=r,e.ray.intersectsSphere(ua)===!1)return;vf.copy(s).invert(),io.copy(e.ray).applyMatrix4(vf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let y=f,g=m-1;y<g;y+=l){let p=h.getX(y),_=h.getX(y+1),b=da(this,e,io,c,p,_);b&&t.push(b)}if(this.isLineLoop){let y=h.getX(m-1),g=h.getX(f),p=da(this,e,io,c,y,g);p&&t.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let y=f,g=m-1;y<g;y+=l){let p=da(this,e,io,c,y,y+1);p&&t.push(p)}if(this.isLineLoop){let y=da(this,e,io,c,m-1,f);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};bf=new P,wf=new P,Ba=class extends Ar{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)bf.fromBufferAttribute(t,s),wf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+bf.distanceTo(wf);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ka=class extends Ar{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},wo=class extends on{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ef=new Ve,ch=new Ts,fa=new En,pa=new P,Ha=class extends Ct{constructor(e=new Dt,t=new wo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(s),fa.radius+=r,e.ray.intersectsSphere(fa)===!1)return;Ef.copy(s).invert(),ch.copy(e.ray).applyMatrix4(Ef);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,y=f;m<y;m++){let g=l.getX(m);pa.fromBufferAttribute(u,g),Sf(pa,g,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,y=f;m<y;m++)pa.fromBufferAttribute(u,m),Sf(pa,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};an=class extends Wt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ge:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new P,s=[],r=[],o=[],a=new P,c=new Ve;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Ht(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ht(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Eo=class extends Un{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ge){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},lh=class extends Eo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};ma=new P,il=new Xh,sl=new Xh,rl=new Xh,hh=class extends Un{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(ma.subVectors(s[0],s[1]).add(s[0]),l=ma);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ma.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ma),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),il.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,y,g),sl.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,y,g),rl.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,y,g)}else this.curveType==="catmullrom"&&(il.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),sl.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),rl.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(il.calc(c),sl.calc(c),rl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};za=class extends Un{constructor(e=new ge,t=new ge,n=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fo(e,s.x,r.x,o.x,a.x),fo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},uh=class extends Un{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fo(e,s.x,r.x,o.x,a.x),fo(e,s.y,r.y,o.y,a.y),fo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ga=class extends Un{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dh=class extends Un{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Va=class extends Un{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(uo(e,s.x,r.x,o.x),uo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fh=class extends Un{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(uo(e,s.x,r.x,o.x),uo(e,s.y,r.y,o.y),uo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wa=class extends Un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Tf(a,c.x,l.x,h.x,u.x),Tf(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ge().fromArray(s))}return this}},ph=Object.freeze({__proto__:null,ArcCurve:lh,CatmullRomCurve3:hh,CubicBezierCurve:za,CubicBezierCurve3:uh,EllipseCurve:Eo,LineCurve:Ga,LineCurve3:dh,QuadraticBezierCurve:Va,QuadraticBezierCurve3:fh,SplineCurve:Wa}),mh=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ph[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ph[s.type]().fromJSON(s))}return this}},So=class extends mh{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ga(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Va(this.currentPoint.clone(),new ge(e,t),new ge(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new za(this.currentPoint.clone(),new ge(e,t),new ge(n,s),new ge(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Wa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Eo(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Qi=class i extends Dt{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ht(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new P,d=new ge,f=new P,m=new P,y=new P,g=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-g,f.z=p*0,y.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(y.x,y.y,y.z);break;default:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),c.push(f.x,f.y,f.z),y.copy(m)}for(let _=0;_<=t;_++){let b=n+_*h*s,v=Math.sin(b),O=Math.cos(b);for(let I=0;I<=e.length-1;I++){u.x=e[I].x*v,u.y=e[I].y,u.z=e[I].x*O,o.push(u.x,u.y,u.z),d.x=_/t,d.y=I/(e.length-1),a.push(d.x,d.y);let D=c[3*I+0]*v,U=c[3*I+1],E=c[3*I+0]*O;l.push(D,U,E)}}for(let _=0;_<t;_++)for(let b=0;b<e.length-1;b++){let v=b+_*e.length,O=v,I=v+e.length,D=v+e.length+1,U=v+1;r.push(O,I,U),r.push(D,U,I)}this.setIndex(r),this.setAttribute("position",new it(o,3)),this.setAttribute("uv",new it(a,2)),this.setAttribute("normal",new it(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},$n=class i extends Qi{constructor(e=1,t=1,n=4,s=8){let r=new So;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},ri=class i extends Dt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new P,h=new ge;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(a,3)),this.setAttribute("uv",new it(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ot=class i extends Dt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,y=[],g=n/2,p=0;_(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(d,3)),this.setAttribute("uv",new it(f,2));function _(){let v=new P,O=new P,I=0,D=(t-e)/n;for(let U=0;U<=r;U++){let E=[],w=U/r,N=w*(t-e)+e;for(let F=0;F<=s;F++){let z=F/s,K=z*c+a,j=Math.sin(K),J=Math.cos(K);O.x=N*j,O.y=-w*n+g,O.z=N*J,u.push(O.x,O.y,O.z),v.set(j,D,J).normalize(),d.push(v.x,v.y,v.z),f.push(z,1-w),E.push(m++)}y.push(E)}for(let U=0;U<s;U++)for(let E=0;E<r;E++){let w=y[E][U],N=y[E+1][U],F=y[E+1][U+1],z=y[E][U+1];(e>0||E!==0)&&(h.push(w,N,z),I+=3),(t>0||E!==r-1)&&(h.push(N,F,z),I+=3)}l.addGroup(p,I,0),p+=I}function b(v){let O=m,I=new ge,D=new P,U=0,E=v===!0?e:t,w=v===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,g*w,0),d.push(0,w,0),f.push(.5,.5),m++;let N=m;for(let F=0;F<=s;F++){let K=F/s*c+a,j=Math.cos(K),J=Math.sin(K);D.x=E*J,D.y=g*w,D.z=E*j,u.push(D.x,D.y,D.z),d.push(0,w,0),I.x=j*.5+.5,I.y=J*.5*w+.5,f.push(I.x,I.y),m++}for(let F=0;F<s;F++){let z=O+F,K=N+F;v===!0?h.push(K,K+1,z):h.push(K+1,K,z),U+=3}l.addGroup(p,U,v===!0?1:2),p+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},It=class i extends ot{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xa=class i extends Dt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new it(r,3)),this.setAttribute("normal",new it(r.slice(),3)),this.setAttribute("uv",new it(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let b=new P,v=new P,O=new P;for(let I=0;I<t.length;I+=3)f(t[I+0],b),f(t[I+1],v),f(t[I+2],O),c(b,v,O,_)}function c(_,b,v,O){let I=O+1,D=[];for(let U=0;U<=I;U++){D[U]=[];let E=_.clone().lerp(v,U/I),w=b.clone().lerp(v,U/I),N=I-U;for(let F=0;F<=N;F++)F===0&&U===I?D[U][F]=E:D[U][F]=E.clone().lerp(w,F/N)}for(let U=0;U<I;U++)for(let E=0;E<2*(I-U)-1;E++){let w=Math.floor(E/2);E%2===0?(d(D[U][w+1]),d(D[U+1][w]),d(D[U][w])):(d(D[U][w+1]),d(D[U+1][w+1]),d(D[U+1][w]))}}function l(_){let b=new P;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(_),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function h(){let _=new P;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let v=g(_)/2/Math.PI+.5,O=p(_)/Math.PI+.5;o.push(v,1-O)}m(),u()}function u(){for(let _=0;_<o.length;_+=6){let b=o[_+0],v=o[_+2],O=o[_+4],I=Math.max(b,v,O),D=Math.min(b,v,O);I>.9&&D<.1&&(b<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),O<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,b){let v=_*3;b.x=e[v+0],b.y=e[v+1],b.z=e[v+2]}function m(){let _=new P,b=new P,v=new P,O=new P,I=new ge,D=new ge,U=new ge;for(let E=0,w=0;E<r.length;E+=9,w+=6){_.set(r[E+0],r[E+1],r[E+2]),b.set(r[E+3],r[E+4],r[E+5]),v.set(r[E+6],r[E+7],r[E+8]),I.set(o[w+0],o[w+1]),D.set(o[w+2],o[w+3]),U.set(o[w+4],o[w+5]),O.copy(_).add(b).add(v).divideScalar(3);let N=g(O);y(I,w+0,_,N),y(D,w+2,b,N),y(U,w+4,v,N)}}function y(_,b,v,O){O<0&&_.x===1&&(o[b]=_.x-1),v.x===0&&v.z===0&&(o[b]=O/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Zn=class i extends Xa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},oi=class extends So{constructor(e){super(e),this.uuid=Dn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new So().fromJSON(s))}return this}},zv={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=sp(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,d,f;if(n&&(r=qv(i,e,r,t)),i.length>80*t){a=l=i[0],c=h=i[1];for(let m=t;m<s;m+=t)u=i[m],d=i[m+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return To(r,o,t,a,c,f,0),o}};Ki=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Rf(e),Cf(n,e);let o=e.length;t.forEach(Rf);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Cf(n,t[c]);let a=zv.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};qa=class i extends Dt{constructor(e=new oi([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new it(s,3)),this.setAttribute("uv",new it(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:sM,b,v=!1,O,I,D,U;p&&(b=p.getSpacedPoints(h),v=!0,d=!1,O=p.computeFrenetFrames(h,!1),I=new P,D=new P,U=new P),d||(g=0,f=0,m=0,y=0);let E=a.extractPoints(l),w=E.shape,N=E.holes;if(!Ki.isClockWise(w)){w=w.reverse();for(let ee=0,ue=N.length;ee<ue;ee++){let L=N[ee];Ki.isClockWise(L)&&(N[ee]=L.reverse())}}let z=Ki.triangulateShape(w,N),K=w;for(let ee=0,ue=N.length;ee<ue;ee++){let L=N[ee];w=w.concat(L)}function j(ee,ue,L){return ue||console.error("THREE.ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(ue,L)}let J=w.length,ae=z.length;function W(ee,ue,L){let Re,xe,Ie,be=ee.x-ue.x,Me=ee.y-ue.y,Pe=L.x-ee.x,R=L.y-ee.y,S=be*be+Me*Me,T=be*R-Me*Pe;if(Math.abs(T)>Number.EPSILON){let X=Math.sqrt(S),k=Math.sqrt(Pe*Pe+R*R),B=ue.x-Me/X,Q=ue.y+be/X,re=L.x-R/k,H=L.y+Pe/k,fe=((re-B)*R-(H-Q)*Pe)/(be*R-Me*Pe);Re=B+be*fe-ee.x,xe=Q+Me*fe-ee.y;let ne=Re*Re+xe*xe;if(ne<=2)return new ge(Re,xe);Ie=Math.sqrt(ne/2)}else{let X=!1;be>Number.EPSILON?Pe>Number.EPSILON&&(X=!0):be<-Number.EPSILON?Pe<-Number.EPSILON&&(X=!0):Math.sign(Me)===Math.sign(R)&&(X=!0),X?(Re=-Me,xe=be,Ie=Math.sqrt(S)):(Re=be,xe=Me,Ie=Math.sqrt(S/2))}return new ge(Re/Ie,xe/Ie)}let x=[];for(let ee=0,ue=K.length,L=ue-1,Re=ee+1;ee<ue;ee++,L++,Re++)L===ue&&(L=0),Re===ue&&(Re=0),x[ee]=W(K[ee],K[L],K[Re]);let M=[],C,V=x.concat();for(let ee=0,ue=N.length;ee<ue;ee++){let L=N[ee];C=[];for(let Re=0,xe=L.length,Ie=xe-1,be=Re+1;Re<xe;Re++,Ie++,be++)Ie===xe&&(Ie=0),be===xe&&(be=0),C[Re]=W(L[Re],L[Ie],L[be]);M.push(C),V=V.concat(C)}for(let ee=0;ee<g;ee++){let ue=ee/g,L=f*Math.cos(ue*Math.PI/2),Re=m*Math.sin(ue*Math.PI/2)+y;for(let xe=0,Ie=K.length;xe<Ie;xe++){let be=j(K[xe],x[xe],Re);te(be.x,be.y,-L)}for(let xe=0,Ie=N.length;xe<Ie;xe++){let be=N[xe];C=M[xe];for(let Me=0,Pe=be.length;Me<Pe;Me++){let R=j(be[Me],C[Me],Re);te(R.x,R.y,-L)}}}let ce=m+y;for(let ee=0;ee<J;ee++){let ue=d?j(w[ee],V[ee],ce):w[ee];v?(D.copy(O.normals[0]).multiplyScalar(ue.x),I.copy(O.binormals[0]).multiplyScalar(ue.y),U.copy(b[0]).add(D).add(I),te(U.x,U.y,U.z)):te(ue.x,ue.y,0)}for(let ee=1;ee<=h;ee++)for(let ue=0;ue<J;ue++){let L=d?j(w[ue],V[ue],ce):w[ue];v?(D.copy(O.normals[ee]).multiplyScalar(L.x),I.copy(O.binormals[ee]).multiplyScalar(L.y),U.copy(b[ee]).add(D).add(I),te(U.x,U.y,U.z)):te(L.x,L.y,u/h*ee)}for(let ee=g-1;ee>=0;ee--){let ue=ee/g,L=f*Math.cos(ue*Math.PI/2),Re=m*Math.sin(ue*Math.PI/2)+y;for(let xe=0,Ie=K.length;xe<Ie;xe++){let be=j(K[xe],x[xe],Re);te(be.x,be.y,u+L)}for(let xe=0,Ie=N.length;xe<Ie;xe++){let be=N[xe];C=M[xe];for(let Me=0,Pe=be.length;Me<Pe;Me++){let R=j(be[Me],C[Me],Re);v?te(R.x,R.y+b[h-1].y,b[h-1].x+L):te(R.x,R.y,u+L)}}}G(),Y();function G(){let ee=s.length/3;if(d){let ue=0,L=J*ue;for(let Re=0;Re<ae;Re++){let xe=z[Re];_e(xe[2]+L,xe[1]+L,xe[0]+L)}ue=h+g*2,L=J*ue;for(let Re=0;Re<ae;Re++){let xe=z[Re];_e(xe[0]+L,xe[1]+L,xe[2]+L)}}else{for(let ue=0;ue<ae;ue++){let L=z[ue];_e(L[2],L[1],L[0])}for(let ue=0;ue<ae;ue++){let L=z[ue];_e(L[0]+J*h,L[1]+J*h,L[2]+J*h)}}n.addGroup(ee,s.length/3-ee,0)}function Y(){let ee=s.length/3,ue=0;se(K,ue),ue+=K.length;for(let L=0,Re=N.length;L<Re;L++){let xe=N[L];se(xe,ue),ue+=xe.length}n.addGroup(ee,s.length/3-ee,1)}function se(ee,ue){let L=ee.length;for(;--L>=0;){let Re=L,xe=L-1;xe<0&&(xe=ee.length-1);for(let Ie=0,be=h+g*2;Ie<be;Ie++){let Me=J*Ie,Pe=J*(Ie+1),R=ue+Re+Me,S=ue+xe+Me,T=ue+xe+Pe,X=ue+Re+Pe;Te(R,S,T,X)}}}function te(ee,ue,L){c.push(ee),c.push(ue),c.push(L)}function _e(ee,ue,L){we(ee),we(ue),we(L);let Re=s.length/3,xe=_.generateTopUV(n,s,Re-3,Re-2,Re-1);Ye(xe[0]),Ye(xe[1]),Ye(xe[2])}function Te(ee,ue,L,Re){we(ee),we(ue),we(Re),we(ue),we(L),we(Re);let xe=s.length/3,Ie=_.generateSideWallUV(n,s,xe-6,xe-3,xe-2,xe-1);Ye(Ie[0]),Ye(Ie[1]),Ye(Ie[3]),Ye(Ie[1]),Ye(Ie[2]),Ye(Ie[3])}function we(ee){s.push(c[ee*3+0]),s.push(c[ee*3+1]),s.push(c[ee*3+2])}function Ye(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return rM(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ph[s.type]().fromJSON(s)),new i(n,e.options)}},sM={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new ge(r,o),new ge(a,c),new ge(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],y=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ge(o,1-c),new ge(l,1-u),new ge(d,1-m),new ge(y,1-p)]:[new ge(a,1-c),new ge(h,1-u),new ge(f,1-m),new ge(g,1-p)]}};ai=class i extends Xa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Rr=class i extends Dt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=e,d=(t-e)/s,f=new P,m=new ge;for(let y=0;y<=s;y++){for(let g=0;g<=n;g++){let p=r+g/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let y=0;y<s;y++){let g=y*(n+1);for(let p=0;p<n;p++){let _=p+g,b=_,v=_+n+1,O=_+n+2,I=_+1;a.push(b,v,I),a.push(v,O,I)}}this.setIndex(a),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(l,3)),this.setAttribute("uv",new it(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Cr=class i extends Dt{constructor(e=new oi([new ge(0,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new it(s,3)),this.setAttribute("normal",new it(r,3)),this.setAttribute("uv",new it(o,2));function l(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,m=d.holes;Ki.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){let _=m[g];Ki.isClockWise(_)===!0&&(m[g]=_.reverse())}let y=Ki.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){let _=m[g];f=f.concat(_)}for(let g=0,p=f.length;g<p;g++){let _=f[g];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let g=0,p=y.length;g<p;g++){let _=y[g],b=_[0]+u,v=_[1]+u,O=_[2]+u;n.push(b,v,O),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return oM(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};ze=class i extends Dt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new P,d=new P,f=[],m=[],y=[],g=[];for(let p=0;p<=n;p++){let _=[],b=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let O=0;O<=t;O++){let I=O/t;u.x=-e*Math.cos(s+I*r)*Math.sin(o+b*a),u.y=e*Math.cos(o+b*a),u.z=e*Math.sin(s+I*r)*Math.sin(o+b*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),g.push(I+v,1-b),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let b=h[p][_+1],v=h[p][_],O=h[p+1][_],I=h[p+1][_+1];(p!==0||o>0)&&f.push(b,v,I),(p!==n-1||c<Math.PI)&&f.push(v,O,I)}this.setIndex(f),this.setAttribute("position",new it(m,3)),this.setAttribute("normal",new it(y,3)),this.setAttribute("uv",new it(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Sn=class i extends Dt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new P,u=new P,d=new P;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let y=m/s*r,g=f/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(y),u.y=(e+t*Math.cos(g))*Math.sin(y),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let y=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,_=(s+1)*f+m;o.push(y,g,_),o.push(g,p,_)}this.setIndex(o),this.setAttribute("position",new it(a,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Je=class extends on{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gh,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Tn=class extends Je{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ht(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},lt=class extends on{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gh,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jt,this.combine=Lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};es=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xh=class extends es{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fd,endingEnd:fd}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case pd:r=e,a=2*t-n;break;case md:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case pd:o=e,c=2*n-t;break;case md:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),y=m*m,g=y*m,p=-d*g+2*d*y-d*m,_=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*m+1,b=(-1-f)*g+(1.5+f)*y+.5*m,v=f*g-f*y;for(let O=0;O!==a;++O)r[O]=p*o[h+O]+_*o[l+O]+b*o[c+O]+v*o[u+O];return r}},_h=class extends es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},vh=class extends es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Nn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xa(t,this.TimeBufferType),this.values=xa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xa(e.times,Array),values:xa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _h(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case _r:t=this.InterpolantFactoryMethodDiscrete;break;case vr:t=this.InterpolantFactoryMethodLinear;break;case Tc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _r;case this.InterpolantFactoryMethodLinear:return vr;case this.InterpolantFactoryMethodSmooth:return Tc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&aM(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Tc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let y=t[u+m];if(y!==t[d+m]||y!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=vr;ts=class extends Nn{constructor(e,t,n){super(e,t,n)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=_r;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;Ya=class extends Nn{};Ya.prototype.ValueTypeName="color";Ai=class extends Nn{};Ai.prototype.ValueTypeName="number";Mh=class extends es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Nt.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ri=class extends Nn{InterpolantFactoryMethodLinear(e){return new Mh(this.times,this.values,this.getValueSize(),e)}};Ri.prototype.ValueTypeName="quaternion";Ri.prototype.InterpolantFactoryMethodSmooth=void 0;ns=class extends Nn{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=_r;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;Ci=class extends Nn{};Ci.prototype.ValueTypeName="vector";$a=class{constructor(e="",t=-1,n=[],s=a0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Dn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(hM(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Nn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=cM(c);c=If(c,1,h),l=If(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Ai(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,m,y){if(f.length!==0){let g=[],p=[];ap(f,g,p,m),g.length!==0&&y.push(new u(d,g,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let y=0;y<d[m].morphTargets.length;y++)f[d[m].morphTargets[y]]=-1;for(let y in f){let g=[],p=[];for(let _=0;_!==d[m].morphTargets.length;++_){let b=d[m];g.push(b.time),p.push(b.morphTarget===y?1:0)}s.push(new Ai(".morphTargetInfluence["+y+"]",g,p))}c=f.length*o}else{let f=".bones["+t[u].name+"]";n(Ci,f+".position",d,"pos",s),n(Ri,f+".quaternion",d,"rot",s),n(Ci,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};Yi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},bh=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},uM=new bh,Ii=class{constructor(e){this.manager=e!==void 0?e:uM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ii.DEFAULT_MATERIAL_NAME="__DEFAULT";_i={},wh=class extends Error{constructor(e,t){super(e),this.response=t}},Co=class extends Ii{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Yi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(_i[e]!==void 0){_i[e].push({onLoad:t,onProgress:n,onError:s});return}_i[e]=[],_i[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=_i[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,y=0,g=new ReadableStream({start(p){_();function _(){u.read().then(({done:b,value:v})=>{if(b)p.close();else{y+=v.byteLength;let O=new ProgressEvent("progress",{lengthComputable:m,loaded:y,total:f});for(let I=0,D=h.length;I<D;I++){let U=h[I];U.onProgress&&U.onProgress(O)}p.enqueue(v),_()}},b=>{p.error(b)})}}});return new Response(g)}else throw new wh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{Yi.add(e,l);let h=_i[e];delete _i[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=_i[e];if(h===void 0)throw this.manager.itemError(e),l;delete _i[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}},Eh=class extends Ii{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Yi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=go("img");function c(){h(),Yi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}},Za=class extends Ii{constructor(e){super(e)}load(e,t,n,s){let r=new Wt,o=new Eh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ir=class extends Ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},is=class extends Ir{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ol=new Ve,Pf=new P,Lf=new P,Io=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xo,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Pf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pf),Lf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lf),t.updateMatrixWorld(),ol.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ol),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ol)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sh=class extends Io{constructor(){super(new Ft(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Mr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ka=class extends Ir{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Sh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Df=new Ve,so=new P,al=new P,Th=class extends Io{constructor(){super(new Ft(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ge(4,2),this._viewportCount=6,this._viewports=[new ht(2,1,1,1),new ht(0,1,1,1),new ht(3,1,1,1),new ht(1,1,1,1),new ht(3,0,1,1),new ht(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),so.setFromMatrixPosition(e.matrixWorld),n.position.copy(so),al.copy(n.position),al.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(al),n.updateMatrixWorld(),s.makeTranslation(-so.x,-so.y,-so.z),Df.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Df)}},Kn=class extends Ir{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Th}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ah=class extends Io{constructor(){super(new wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jn=class extends Ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new Ah}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ss=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ja=class extends Ii{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Yi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Yi.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Yi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Yi.add(e,c),r.manager.itemStart(e)}},qh="\\[\\]\\.:\\/",dM=new RegExp("["+qh+"]","g"),Yh="[^"+qh+"]",fM="[^"+qh.replace("\\.","")+"]",pM=/((?:WC+[\/:])*)/.source.replace("WC",Yh),mM=/(WCOD+)?/.source.replace("WCOD",fM),gM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yh),yM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yh),xM=new RegExp("^"+pM+mM+gM+yM+"$"),_M=["material","materials","bones","map"],Rh=class{constructor(e,t,n){let s=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dM,"")}static parseTrackName(e){let t=xM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_M.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=Rh;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Nb=new Float32Array(1),Uf=new Ve,ja=class{constructor(e,t,n=0,s=1/0){this.ray=new Ts(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new yo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Uf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Uf),this}intersectObject(e,t=!0,n=[]){return Ch(e,this,n,t),n.sort(Nf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ch(e[s],this,n,t);return n.sort(Nf),n}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ih}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ih)});function li(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Dt,l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=cp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let y=0;y<o[h].length;++y)f.push(o[h][y][d]);let m=cp(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function cp(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new gt(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let y=h.getComponent(d,m);a.setComponent(d+u,m,y)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function $h(i,e){if(e===Yf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Lo||e===ec){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Lo)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Zh=At(()=>{ci()});function vM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function wM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Je({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:si})),i.DefaultMaterial}function Ls(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Pi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function EM(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function SM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function TM(i){let e,t=i.extensions&&i.extensions[st.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+jh(t.attributes):e=i.indices+":"+jh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+jh(i.targets[n]);return e}function jh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function wu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function AM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function CM(i,e,t){let n=e.attributes,s=new pn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new P(c[0],c[1],c[2]),new P(l[0],l[1],l[2])),a.normalized){let h=wu(Lr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new P,c=new P;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let y=wu(Lr[d.componentType]);c.multiplyScalar(y)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new En;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function dp(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=bu[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return rt.workingColorSpace!==Qt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),Pi(i,e),CM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?EM(i,e.targets,t):i})}var sc,st,Qh,eu,tu,nu,iu,su,ru,ou,au,cu,lu,hu,uu,du,fu,pu,mu,gu,fp,Do,lp,yu,xu,_u,vu,rc,MM,Mu,On,Lr,hp,up,Kh,bu,rs,bM,Jh,RM,Eu,pp=At(()=>{ci();Zh();sc=class extends Ii{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new nu(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new su(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new gu(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=ss.extractUrlBase(e);o=ss.resolveURL(l,this.path)}else o=ss.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Co(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===fp){try{o[st.KHR_BINARY_GLTF]=new yu(e)}catch(u){s&&s(u);return}r=JSON.parse(o[st.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Eu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case st.KHR_MATERIALS_UNLIT:o[u]=new eu;break;case st.KHR_DRACO_MESH_COMPRESSION:o[u]=new xu(r,this.dracoLoader);break;case st.KHR_TEXTURE_TRANSFORM:o[u]=new _u;break;case st.KHR_MESH_QUANTIZATION:o[u]=new vu;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};st={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Qh=class{constructor(e){this.parser=e,this.name=st.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Se(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Qt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Jn(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Kn(h),l.distance=u;break;case"spot":l=new Ka(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Pi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},eu=class{constructor(){this.name=st.KHR_MATERIALS_UNLIT}getMaterialType(){return Et}extendParams(e,t,n){let s=[];e.color=new Se(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Qt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,at))}return Promise.all(s)}},tu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},nu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ge(a,a)}return Promise.all(r)}},iu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},su=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},ru=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Se(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Qt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,at)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},ou=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},au=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Se().setRGB(a[0],a[1],a[2],Qt),Promise.all(r)}},cu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},lu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Se().setRGB(a[0],a[1],a[2],Qt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,at)),Promise.all(r)}},hu=class{constructor(e){this.parser=e,this.name=st.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},uu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},du=class{constructor(e){this.parser=e,this.name=st.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},fu=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},pu=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},mu=class{constructor(e){this.name=st.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},gu=class{constructor(e){this.name=st.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==On.TRIANGLES&&l.mode!==On.TRIANGLE_STRIP&&l.mode!==On.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let m of u){let y=new Ve,g=new P,p=new Nt,_=new P(1,1,1),b=new ji(m.geometry,m.material,d);for(let v=0;v<d;v++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&_.fromBufferAttribute(c.SCALE,v),b.setMatrixAt(v,y.compose(g,p,_));for(let v in c)if(v==="_COLOR_0"){let O=c[v];b.instanceColor=new Cs(O.array,O.itemSize,O.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&m.geometry.setAttribute(v,c[v]);Ct.prototype.copy.call(b,m),this.parser.assignFinalMaterial(b),f.push(b)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},fp="glTF",Do=12,lp={JSON:1313821514,BIN:5130562},yu=class{constructor(e){this.name=st.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Do),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==fp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Do,r=new DataView(e,Do),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===lp.JSON){let l=new Uint8Array(e,Do+o,a);this.content=n.decode(l)}else if(c===lp.BIN){let l=Do+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},xu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=st.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=bu[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=bu[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Lr[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let m in f.attributes){let y=f.attributes[m],g=c[m];g!==void 0&&(y.normalized=g)}u(f)},a,l,Qt,d)})})}},_u=class{constructor(){this.name=st.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},vu=class{constructor(){this.name=st.KHR_MESH_QUANTIZATION}},rc=class extends es{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,m=e*l,y=m-l,g=-2*f+3*d,p=f-d,_=1-g,b=p-d+u;for(let v=0;v!==a;v++){let O=o[y+v+a],I=o[y+v+c]*h,D=o[m+v+a],U=o[m+v]*h;r[v]=_*O+b*I+g*D+p*U}return r}},MM=new Nt,Mu=class extends rc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return MM.fromArray(r).normalize().toArray(r),r}},On={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Lr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},hp={9728:Jt,9729:dn,9984:Uh,9985:ao,9986:ar,9987:ii},up={33071:bi,33648:po,10497:rn},Kh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},bu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},rs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},bM={CUBICSPLINE:void 0,LINEAR:vr,STEP:_r},Jh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};RM=new Ve,Eu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new vM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Za(this.options.manager):this.textureLoader=new Ja(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Co(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Ls(r,a,s),Pi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[st.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(ss.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Kh[s.type],a=Lr[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new gt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Kh[s.type],l=Lr[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,y,g;if(f&&f!==u){let p=Math.floor(d/f),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,b=t.cache.get(_);b||(y=new l(a,p*f,s.count*f/h),b=new Sr(y,f/h),t.cache.add(_,b)),g=new Rs(b,c,d%f/h,m)}else a===null?y=new l(s.count*c):y=new l(a,d,s.count*c),g=new gt(y,c,m);if(s.sparse!==void 0){let p=Kh.SCALAR,_=Lr[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,O=new _(o[1],b,s.sparse.count*p),I=new l(o[2],v,s.sparse.count*c);a!==null&&(g=new gt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let D=0,U=O.length;D<U;D++){let E=O[D];if(g.setX(E,I[D*c]),c>=2&&g.setY(E,I[D*c+1]),c>=3&&g.setZ(E,I[D*c+2]),c>=4&&g.setW(E,I[D*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=hp[d.magFilter]||dn,h.minFilter=hp[d.minFilter]||ii,h.wrapS=up[d.wrapS]||rn,h.wrapT=up[d.wrapT]||rn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Jt&&h.minFilter!==dn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(y){let g=new Wt(y);g.needsUpdate=!0,d(g)}),t.load(ss.resolveURL(u,r.path),m,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Pi(u,o),u.userData.mimeType=o.mimeType||AM(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[st.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[st.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[st.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new wo,on.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new bo,on.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Je}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[st.KHR_MATERIALS_UNLIT]){let u=s[st.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Se(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Qt),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,at)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Rt);let h=r.alphaMode||Jh.OPAQUE;if(h===Jh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Jh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Et&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ge(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Et&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Et){let u=r.emissiveFactor;a.emissive=new Se().setRGB(u[0],u[1],u[2],Qt)}return r.emissiveTexture!==void 0&&o!==Et&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,at)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Pi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ls(s,u,r),u})}createUniqueName(e){let t=wt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[st.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return dp(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=TM(l),u=s[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[st.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=dp(new Dt,l,t),s[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?wM(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let y=h[f],g=o[f],p,_=l[f];if(g.mode===On.TRIANGLES||g.mode===On.TRIANGLE_STRIP||g.mode===On.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new Ua(y,_):new $e(y,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===On.TRIANGLE_STRIP?p.geometry=$h(p.geometry,ec):g.mode===On.TRIANGLE_FAN&&(p.geometry=$h(p.geometry,Lo));else if(g.mode===On.LINES)p=new Ba(y,_);else if(g.mode===On.LINE_STRIP)p=new Ar(y,_);else if(g.mode===On.LINE_LOOP)p=new ka(y,_);else if(g.mode===On.POINTS)p=new Ha(y,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&SM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Pi(p,r),g.extensions&&Ls(s,p,g),t.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Ls(s,u[0],r),u[0];let d=new nt;r.extensions&&Ls(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ft(Bt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new wr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Pi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let d=new Ve;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Tr(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],m=s.samplers[f.sampler],y=f.target,g=y.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,_=s.parameters!==void 0?s.parameters[m.output]:m.output;y.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",_)),l.push(m),h.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],y=u[3],g=u[4],p=[];for(let _=0,b=d.length;_<b;_++){let v=d[_],O=f[_],I=m[_],D=y[_],U=g[_];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let E=n._createAnimationTracks(v,O,I,D,U);if(E)for(let w=0;w<E.length;w++)p.push(E[w])}return new $a(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,RM)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Mo:l.length>1?h=new nt:l.length===1?h=l[0]:h=new Ct,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Pi(h,r),r.extensions&&Ls(n,h,r),r.matrix!==void 0){let u=new Ve;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new nt;n.name&&(r.name=s.createUniqueName(n.name)),Pi(r,n),n.extensions&&Ls(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof on||d instanceof Wt)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];rs[r.path]===rs.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(rs[r.path]){case rs.weights:l=Ai;break;case rs.rotation:l=Ri;break;case rs.position:case rs.scale:l=Ci;break;default:switch(n.itemSize){case 1:l=Ai;break;case 2:case 3:default:l=Ci;break}break}let h=s.interpolation!==void 0?bM[s.interpolation]:vr,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let m=new l(c[d]+"."+rs[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=wu(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ri?Mu:rc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});function oc(i=1){let e=i>>>0,t=()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return{next:t,range:(n,s)=>n+(s-n)*t(),int:(n,s)=>n+Math.floor(t()*(s-n+1)),chance:n=>t()<n}}var Su=At(()=>{});function Dr(i,e){let t=(e-i)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t}function Ur(i,e,t){let n=Dr(i,e);return Math.abs(n)<=t?e:i+Math.sign(n)*t}function mp(i,e,t,n,s,r=0){let o=Yt(s,i),a=os(o);if(a>t+r)return!1;if(a<=r)return!0;let c=n/2+(r>0?Math.atan2(r,Math.max(a,.01)):0);return Math.abs(Dr(e,yn(o)))<=c}function gp(i,e,t,n=0){return gn(i,t)<=e+n}var Yt,jn,An,os,gn,as,yn,ac,Tu,Au=At(()=>{Yt=(i,e)=>({x:i.x-e.x,y:i.y-e.y}),jn=(i,e)=>({x:i.x+e.x,y:i.y+e.y}),An=(i,e)=>({x:i.x*e,y:i.y*e}),os=i=>Math.hypot(i.x,i.y),gn=(i,e)=>Math.hypot(i.x-e.x,i.y-e.y),as=i=>{let e=os(i);return e>1e-9?{x:i.x/e,y:i.y/e}:{x:0,y:0}},yn=i=>Math.atan2(i.y,i.x),ac=i=>({x:Math.cos(i),y:Math.sin(i)}),Tu=i=>i*Math.PI/180});function xp(i,e,t,n){let s=e.ai,r=e.def.ai,o=[...i.entities.values()].filter(a=>a.kind==="player"&&a.alive);switch(e.moving=!1,s.state){case"idle":{let a=o.find(c=>gn(c.pos,e.pos)<=r.aggroRadius);if(a){s.state="alert",s.timer=r.noticeDelay,i.addThreat(e,a,1),e.targetId=a.id,e.facing=yn(Yt(a.pos,e.pos)),n.emit("alert",{id:e.id,targetId:a.id});return}LM(i,e,t);return}case"alert":{let a=i.get(e.targetId);a&&a.alive&&(e.facing=Ur(e.facing,yn(Yt(a.pos,e.pos)),8*t)),s.timer-=t,s.timer<=0&&n.engage(e);return}case"evade":{let a=Yt(e.spawn,e.pos),c=os(a),l=e.def.stats.moveSpeed*r.evadeSpeedFactor*t;c<=l?(e.pos={...e.spawn},e.hp=e.maxHp,e.statuses={},e.cooldowns={},e.threat.clear(),e.targetId=null,s.state="idle",s.used={},s.timer=1.5,n.emit("evade_end",{id:e.id})):(e.pos=jn(e.pos,An(as(a),l)),e.facing=yn(a),e.moving=!0);return}case"combat":PM(i,e,t,n,o);return;default:}}function Ru(i,e,t,n){e.ai.state="evade",e.cast=null,e.targetId=null,e.statuses={},e.threat.clear(),t.emit("evade_start",{id:e.id,reason:n})}function IM(i,e){if(i.has(e,"taunted")){let s=i.get(e.statuses.taunted.by);if(s&&s.alive)return s}let t=null,n=-1;for(let[s,r]of e.threat){let o=i.get(s);o&&o.alive&&r>n&&(t=o,n=r)}return t}function PM(i,e,t,n,s){let r=e.ai,o=e.def.ai;if(gn(e.pos,e.spawn)>o.leashRadius)return Ru(i,e,n,"leash");if(i.time-r.lastEngageAction>o.outOfReachEvadeTime)return Ru(i,e,n,"out_of_reach");for(let u of s)!e.threat.has(u.id)&&gn(u.pos,e.pos)<=o.aggroRadius&&i.addThreat(e,u,1);let a=IM(i,e);if(!a)return Ru(i,e,n,"no_target");if(e.targetId!==a.id&&(e.targetId=a.id,n.emit("target_change",{id:e.id,targetId:a.id})),i.ccd(e)||e.cast)return;let c=gn(e.pos,a.pos),l=yn(Yt(a.pos,e.pos));if(e.facing=Ur(e.facing,l,6*t),i.time-r.lastAttackEnd>=o.minGapBetweenAttacks){let u=[...e.def.abilities].sort((d,f)=>(f.priority??0)-(d.priority??0));for(let d of u){if(i.cooldownLeft(e,d.id)>0)continue;let f=d.use??{};if(!(f.once&&r.used[d.id])&&!(f.belowHpPct!=null&&e.hp/e.maxHp>f.belowHpPct)&&!(f.minDistance!=null&&c<f.minDistance)&&!(f.maxDistance!=null&&c>f.maxDistance+a.radius)&&!(f.minFightTime!=null&&i.time-r.fightStart<f.minFightTime)&&!(d.aim==="target"&&Math.abs(Dr(e.facing,l))>.6)){r.used[d.id]=!0,e.facing=l,n.startCast(e,d);return}}}let h=o.meleeRange-.3;if(c>h){let u=e.def.stats.moveSpeed*(i.has(e,"enraged")?1.1:1),d=Math.min(u*t,c-h);e.pos=n.clampToBounds(jn(e.pos,An(ac(l),d))),e.moving=!0}}function LM(i,e,t){let n=e.ai,s=e.def.ai;if(!n.wanderTo){if(n.timer-=t,n.timer<=0){let c=i.rng.range(0,Math.PI*2),l=i.rng.range(.5,s.wanderRadius);n.wanderTo={x:e.spawn.x+Math.cos(c)*l,y:e.spawn.y+Math.sin(c)*l}}return}let r=Yt(n.wanderTo,e.pos),o=os(r),a=e.def.stats.moveSpeed*s.wanderSpeedFactor*t;if(o<=a)e.pos={...n.wanderTo},n.wanderTo=null,n.timer=i.rng.range(...s.wanderPause);else{let c=jn(e.pos,An(as(r),a));if(i.blocked&&i.blocked(c)){n.wanderTo=null,n.timer=i.rng.range(...s.wanderPause);return}e.pos=c,e.facing=Ur(e.facing,yn(r),3*t),e.moving=!0}}var _p=At(()=>{Au()});function vp({rules:i,classes:e={},mobs:t={},seed:n=1,bounds:s=null,obstacles:r=[]}){let o=oc(n),a=new Map,c=[],l=1,h={time:0,rules:i,classes:e,mobs:t,rng:o,entities:a,bounds:s,obstacles:r},u=(x,M={})=>c.push({t:cc(h.time),type:x,...M});h.emit=u,h.spawnPlayer=(x,M,C="Player")=>{let V=e[x];if(!V)throw new Error(`unknown class ${x}`);let ce=d("player",V,M);return ce.name=C,ce.team="players",ce.mana=V.stats.maxMana,ce.maxMana=V.stats.maxMana,ce.swing={timer:0,pending:null},ce.gear=null,a.set(ce.id,ce),u("spawn",{id:ce.id,kind:"player",def:V.id}),ce.id},h.spawnMob=(x,M)=>{let C=t[x];if(!C)throw new Error(`unknown mob ${x}`);let V=d("mob",C,M);return V.name=C.name,V.team="enemies",V.threat=new Map,V.ai={state:"idle",timer:o.range(...C.ai.wanderPause),wanderTo:null,fightStart:0,lastAttackEnd:-99,lastEngageAction:0,used:{}},a.set(V.id,V),u("spawn",{id:V.id,kind:"mob",def:C.id}),V.id};function d(x,M,C){return{id:l++,kind:x,defId:M.id,def:M,pos:{...C},spawn:{...C},facing:Math.PI/2,radius:M.stats.radius??i.bodyRadius?.player??.5,hp:M.stats.maxHp,maxHp:M.stats.maxHp,mana:0,maxMana:0,alive:!0,cast:null,dash:null,queued:null,cooldowns:{},statuses:{},absorb:0,moveIntent:{x:0,y:0},moving:!1,targetId:null,lastCombat:-99,deadAt:null}}h.get=x=>a.get(x),h.drainEvents=()=>{let x=c;return c=[],x},h.has=(x,M)=>!!x.statuses[M]&&x.statuses[M].until>h.time,h.ccd=x=>[...Cu].some(M=>h.has(x,M)),h.cooldownLeft=(x,M)=>Math.max(0,(x.cooldowns[M]??0)-h.time),h.inCombat=x=>h.time-x.lastCombat<i.outOfCombatDelay,h.abilityDef=(x,M)=>x.def.abilities.find(C=>C.id===M),h.hasGear=(x,M)=>!M||!x.gear||x.gear.includes(M),h.setGear=(x,M)=>{let C=a.get(x);C&&(C.gear=M?[...M]:null,u("gear",{id:x,gear:C.gear}))},h.giveGear=(x,M)=>{let C=a.get(x);C&&(C.gear&&!C.gear.includes(M)&&C.gear.push(M),u("gear",{id:x,gear:C.gear,added:M}))},h.autoAttackOf=x=>h.hasGear(x,x.def.autoAttack.requires)?x.def.autoAttack:x.def.unarmedAttack??null,h.speedMult=x=>h.has(x,"enraged")?x.statuses.enraged.speed:1,h.setMoveIntent=(x,M,C)=>{let V=a.get(x);if(!V)return;let ce=Math.hypot(M,C);V.moveIntent=ce>1?{x:M/ce,y:C/ce}:{x:M,y:C}},h.setTarget=(x,M)=>{let C=a.get(x);C&&(C.targetId=M)},h.useAbility=(x,M,C={})=>{let V=a.get(x);if(!V)return{ok:!1,reason:"no_entity"};let ce=h.abilityDef(V,M);if(!ce)return{ok:!1,reason:"unknown_ability"};let G=f(V,ce);if(G==="busy"&&!C.fromQueue){let Y=V.dash?.2:Math.max(0,V.cast.endAt-h.time);if(Y<=DM)return V.queued={abilityId:M,until:h.time+Y+.1},{ok:!1,reason:"queued"}}return G?(C.fromQueue||u("ability_fail",{id:x,ability:M,reason:G}),{ok:!1,reason:G}):(m(V,ce),{ok:!0})};function f(x,M){if(!x.alive)return"dead";if(!h.hasGear(x,M.requires))return"locked";if(h.ccd(x))return"stunned";if(h.cooldownLeft(x,M.id)>0)return"cooldown";if((M.cost?.mana??0)>x.mana)return"mana";if(x.cast||x.dash)return"busy";let C=x.targetId?a.get(x.targetId):null,V=C&&C.alive&&C.team!==x.team;return M.requiresTarget&&!V?"no_target":M.requiresTarget&&gn(x.pos,C.pos)>M.range+C.radius?"range":null}h.canUse=(x,M)=>{let C=a.get(x);return f(C,h.abilityDef(C,M))};function m(x,M){let C=x.targetId?a.get(x.targetId):null,V=C&&C.alive&&C.team!==x.team;M.cost?.mana&&(x.mana-=M.cost.mana);let ce=h.speedMult(x);x.cooldowns[M.id]=h.time+M.cooldown/ce;let G=x.facing,Y={...x.pos};if(V&&(M.aim==="target"||M.aim==="target_or_forward"||M.aim==="target_ground")&&(G=yn(Yt(C.pos,x.pos)),Y={...C.pos},x.facing=G),M.shape.type==="dash"){y(x,M,V?C:null);return}let se=M.windup/ce;x.cast={abilityId:M.id,ab:M,phase:"windup",start:h.time,impactAt:h.time+se,endAt:h.time+se+M.recovery/ce,dir:G,point:Y,targetId:V?C.id:null},M.shape.type!=="self"&&M.shape.type!=="single"&&(x.lastCombat=h.time);let te=M.shape.at==="aim"?Y:{...x.pos};u("cast_start",{id:x.id,ability:M.id,windup:cc(se),interruptible:!!M.interruptible,telegraph:M.telegraph??null,shape:M.shape,center:te,dir:cc(G),targetId:x.cast.targetId}),se<=0&&g(x)}function y(x,M,C){let V;if(C){let ce=gn(x.pos,C.pos),G=C.radius+x.radius+.3,Y=Math.min(M.shape.distance,Math.max(0,ce-G));V=jn(x.pos,An(as(Yt(C.pos,x.pos)),Y))}else V=jn(x.pos,An(ac(x.facing),M.shape.distance));V=J(V),x.dash={ab:M,from:{...x.pos},to:V,speed:M.shape.speed,targetId:C?.id??null},x.lastCombat=h.time,u("dash_start",{id:x.id,ability:M.id,from:{...x.pos},to:V})}function g(x){let M=x.cast,C=M.ab;M.phase="recovery";let V=p(x,C,M);u("impact",{id:x.id,ability:C.id,hits:V.map(ce=>ce.id),center:C.shape.at==="aim"?M.point:{...x.pos},dir:cc(M.dir)}),_(x,C,V),x.kind==="mob"&&(x.ai.lastAttackEnd=M.endAt)}function p(x,M,C){let V=M.shape,ce=[...a.values()].filter(Y=>Y.alive&&Y.team!==x.team),G=Y=>x.kind==="player"?Y.radius:0;switch(V.type){case"self":return[x];case"single":{let Y=C.targetId?a.get(C.targetId):null;return Y&&Y.alive&&gn(x.pos,Y.pos)<=M.range+Y.radius+.5?[Y]:[]}case"cone":return ce.filter(Y=>mp(x.pos,C.dir,V.radius,Tu(V.angle),Y.pos,G(Y)));case"circle":{let Y=V.at==="aim"?C.point:x.pos;return ce.filter(se=>gp(Y,V.radius,se.pos,G(se)))}default:return[]}}function _(x,M,C){for(let V of M.effects){if(V.self){b(x,x,V,M);continue}for(let ce of C)b(x,ce,V,M)}}function b(x,M,C,V,ce={}){switch(C.type){case"damage":if(C.onArrival&&!ce.arrival)return;O(x,M,C.base,C.spread??0,V.id);break;case"status":if(C.ifNotInterrupted&&M._interruptedBy===V.id&&M._interruptedAt===h.time)return;v(M,C.status,C,x);break;case"interrupt":{if(M.cast&&M.cast.phase==="windup"&&M.cast.ab.interruptible){u("interrupted",{id:M.id,by:x.id,ability:M.cast.abilityId}),M.kind==="mob"&&(delete M.ai.used[M.cast.abilityId],M.ai.lastAttackEnd=h.time),M.cast=null,M._interruptedBy=V.id,M._interruptedAt=h.time;for(let Y of C.onSuccess??[])b(x,M,Y,V,{interrupted:!0})}else M.cast&&M.cast.phase==="windup"&&u("unstoppable",{id:M.id,by:x.id,ability:M.cast.abilityId});break}case"taunt":M.kind==="mob"&&M.alive&&(v(M,"taunted",{duration:C.duration},x),M.statuses.taunted.by=x.id,D(M,x,1),(M.ai.state==="idle"||M.ai.state==="alert")&&U(M));break;case"leap":{if(x.cast){let G=x.cast.point,Y=gn(x.pos,G);Y>.01&&(x.pos=J(jn(x.pos,An(as(Yt(G,x.pos)),Math.max(0,Y-(C.stopShort??.8))))))}break}case"absorb":{M.absorb=Math.round(M.maxHp*C.pctMaxHp),M.statuses.absorb={until:h.time+C.duration,start:h.time},u("absorb",{id:M.id,amount:M.absorb});break}}}function v(x,M,C,V){if(x.alive&&!(x.kind==="mob"&&x.ai.state==="evade")){if(Cu.has(M)&&x.cast&&x.cast.phase==="windup"&&!x.cast.ab.interruptible&&x.kind==="mob"){u("unstoppable",{id:x.id,by:V?.id,ability:x.cast.abilityId});return}x.statuses[M]={...C,until:h.time+C.duration,start:h.time},Cu.has(M)&&(x.cast&&(u("cast_cancel",{id:x.id,ability:x.cast.abilityId}),x.cast=null),x.queued=null),u("status",{id:x.id,status:M,duration:C.duration,by:V?.id??null})}}h.applyStatus=v;function O(x,M,C,V,ce){if(!M.alive)return;if(I(M)){u("immune",{id:M.id,by:x.id,ability:ce});return}let G=C*(1+o.range(-V,V)),Y=!1;x.kind==="player"&&o.chance(i.critChance)&&(Y=!0,G*=i.critMultiplier),h.has(x,"enraged")&&(G*=x.statuses.enraged.damage),h.has(M,"exposed")&&(G*=1.3);let se=M.def.stats.armor??0;G*=1-se/(se+i.armorConstant);let te=!1,_e=!1;if(h.has(M,"block")){let we=M.statuses.block,Ye=yn(Yt(x.pos,M.pos));if(Math.abs(Dr(M.facing,Ye))<=Tu(we.arc)/2)if(h.time-we.start<=we.perfectWindow){if(_e=!0,G=0,u("perfect_block",{id:M.id,by:x.id,ability:ce}),M.mana=Math.min(M.maxMana,M.mana+i.perfectBlockManaRefund),x.alive&&x!==M){let ee=x.cast;x.cast=null,ee&&x.kind==="mob"&&(x.ai.lastAttackEnd=h.time),v(x,"stun",{duration:1},M),v(x,"exposed",{duration:3},M)}}else te=!0,G*=1-we.reduction}G=Math.round(G);let Te=0;M.absorb>0&&h.has(M,"absorb")&&G>0&&(Te=Math.min(M.absorb,G),M.absorb-=Te,G-=Te),M.hp=Math.max(0,M.hp-G),x.lastCombat=h.time,M.lastCombat=h.time,M.kind==="mob"&&(D(M,x,G+Te),M.ai.lastEngageAction=h.time,(M.ai.state==="idle"||M.ai.state==="alert")&&U(M)),x.kind==="mob"&&(x.ai.lastEngageAction=h.time),u("damage",{id:M.id,by:x.id,ability:ce,amount:G,crit:Y,blocked:te,perfect:_e,absorbed:Te,hp:M.hp}),M.hp<=0&&E(M,x)}h.applyDamage=O;function I(x){return!!(x.dash||x.kind==="mob"&&x.ai.state==="evade")}function D(x,M,C){if(M.kind!=="player")return;let V=M.def.role==="Tank"?1.5:1;x.threat.set(M.id,(x.threat.get(M.id)??0)+C*V)}h.addThreat=D;function U(x){x.ai.state="combat",x.ai.fightStart=h.time,x.ai.lastEngageAction=h.time,u("aggro",{id:x.id})}h.engage=U;function E(x,M){if(x.alive=!1,x.cast=null,x.dash=null,x.deadAt=h.time,x.statuses={},x.absorb=0,u("death",{id:x.id,by:M?.id??null}),x.kind==="mob"){x.ai.state="dead";let C=[];for(let V of x.def.loot??[])o.chance(V.chance)&&C.push({item:V.item,name:V.name,count:o.int(V.min,V.max)});u("loot",{id:x.id,to:M?.id??null,items:C})}else for(let C of a.values())C.kind==="mob"&&(C.threat.delete(x.id),C.targetId===x.id&&(C.targetId=null))}h.step=x=>{h.time+=x;for(let M of a.values()){if(!M.alive){K(M);continue}w(M),M.kind==="player"?z(M,x):xp(h,M,x,W),N(M),F(M,x)}j()};function w(x){for(let[M,C]of Object.entries(x.statuses))C.until<=h.time&&(delete x.statuses[M],M==="absorb"&&(x.absorb=0),u("status_end",{id:x.id,status:M}))}function N(x){let M=x.cast;M&&(M.phase==="windup"&&h.time>=M.impactAt&&g(x),x.cast&&x.cast.phase==="recovery"&&h.time>=x.cast.endAt&&(x.cast=null,u("cast_end",{id:x.id,ability:M.abilityId})))}function F(x,M){let C=x.dash;if(!C)return;let V=Yt(C.to,x.pos),ce=os(V),G=C.speed*M;if(ce>1e-6&&(x.facing=yn(V)),ce<=G){x.pos={...C.to},x.dash=null,u("dash_end",{id:x.id,ability:C.ab.id});let Y=C.targetId?a.get(C.targetId):null,se=Y&&Y.alive&&gn(x.pos,Y.pos)<=Y.radius+x.radius+1?[Y]:[];for(let te of C.ab.effects)for(let _e of se)b(x,_e,te,C.ab,{arrival:!0});C.ab.recovery>0&&(x.cast={abilityId:C.ab.id,ab:C.ab,phase:"recovery",start:h.time,impactAt:h.time,endAt:h.time+C.ab.recovery,dir:x.facing,point:x.pos})}else x.pos=jn(x.pos,An(as(V),G))}function z(x,M){let C=x.def.stats,V=h.inCombat(x);if(x.mana=Math.min(x.maxMana,x.mana+(V?C.manaRegenInCombat:C.manaRegenOutOfCombat)*M),V||(x.hp=Math.min(x.maxHp,x.hp+x.maxHp*i.outOfCombatHpRegenPctPerSec*M)),x.queued){if(h.time>x.queued.until)x.queued=null;else if(!x.cast&&!x.dash){let _e=x.queued;x.queued=null,h.useAbility(x.id,_e.abilityId,{fromQueue:!0})}}let ce=!x.dash&&!h.ccd(x)&&!h.has(x,"root")&&!(x.cast&&x.cast.phase==="windup"),G=x.moveIntent,Y=Math.hypot(G.x,G.y)>.01;if(x.moving=!1,ce&&Y){let _e=C.moveSpeed*(h.has(x,"block")?.5:1);x.pos=J(jn(x.pos,An(G,_e*M))),x.moving=!0,x.cast||(x.facing=yn(G))}let se=x.targetId?a.get(x.targetId):null,te=h.autoAttackOf(x);if(x.swing.timer=Math.max(0,x.swing.timer-M),x.swing.pending&&h.time>=x.swing.pending.at){let _e=x.swing.pending;x.swing.pending=null;let Te=a.get(_e.targetId),we=_e.aa;Te&&Te.alive&&!h.ccd(x)&&gn(x.pos,Te.pos)<=we.range+Te.radius+.6?(O(x,Te,we.damage,we.spread,we.id),x.mana=Math.min(x.maxMana,x.mana+(we.manaOnHit??0))):u("swing_miss",{id:x.id})}te&&se&&se.alive&&se.team!==x.team&&!x.cast&&!x.dash&&!h.ccd(x)&&!h.has(x,"block")&&x.swing.timer<=0&&!x.swing.pending&&gn(x.pos,se.pos)<=te.range+se.radius&&(x.facing=yn(Yt(se.pos,x.pos)),x.swing.timer=te.interval,x.swing.pending={at:h.time+te.windup,targetId:se.id,aa:te},x.lastCombat=h.time,u("swing",{id:x.id,targetId:se.id,windup:te.windup,attack:te.id})),!x.moving&&se&&se.alive&&!x.cast&&!x.dash&&h.inCombat(x)&&(x.facing=Ur(x.facing,yn(Yt(se.pos,x.pos)),12*M))}function K(x){if(x.kind==="player")h.time-x.deadAt>=i.playerRespawnDelay&&(x.alive=!0,x.hp=x.maxHp,x.mana=x.maxMana,x.pos={...i.graveyard},x.cooldowns={},x.swing={timer:0,pending:null},x.targetId=null,x.lastCombat=-99,u("respawn",{id:x.id,pos:{...x.pos}}));else{let M=x.def.ai;!x._corpseGone&&h.time-x.deadAt>=M.corpseTime&&(x._corpseGone=!0,u("corpse_gone",{id:x.id})),h.time-x.deadAt>=M.respawnDelay&&(Object.assign(x,{alive:!0,hp:x.maxHp,pos:{...x.spawn},cooldowns:{},statuses:{},targetId:null,_corpseGone:!1}),x.threat.clear(),x.ai={state:"idle",timer:1,wanderTo:null,fightStart:0,lastAttackEnd:-99,lastEngageAction:0,used:{}},u("respawn",{id:x.id,pos:{...x.pos}}))}}function j(){let x=[...a.values()].filter(M=>M.alive&&!M.dash);for(let M=0;M<x.length;M++)for(let C=M+1;C<x.length;C++){let V=x[M],ce=x[C],G=Yt(ce.pos,V.pos),Y=os(G),se=V.radius+ce.radius;if(Y<se&&Y>1e-6){let te=An(as(G),se-Y),_e=V.kind==="mob"?.1:.9,Te=ce.kind==="mob"?.1:.9,we=_e+Te;V.pos=J(Yt(V.pos,An(te,_e/we))),ce.pos=J(jn(ce.pos,An(te,Te/we)))}}}function J(x){if(r.length&&(x=ae(x)),!s)return x;if(s.minX!=null)return{x:Math.min(s.maxX,Math.max(s.minX,x.x)),y:Math.min(s.maxY,Math.max(s.minY,x.y))};let M=Math.hypot(x.x-s.x,x.y-s.y);if(M<=s.radius)return x;let C=s.radius/M;return{x:s.x+(x.x-s.x)*C,y:s.y+(x.y-s.y)*C}}function ae(x){let M={...x};for(let C=0;C<2;C++)for(let V of r)if(V.r!=null){let ce=M.x-V.x,G=M.y-V.y,Y=Math.hypot(ce,G),se=V.r+.4;if(Y<se){let te=Y>1e-6?se/Y:0;M=Y>1e-6?{x:V.x+ce*te,y:V.y+G*te}:{x:V.x+se,y:V.y}}}else{let ce=V.minX-.4,G=V.maxX+.4,Y=V.minY-.4,se=V.maxY+.4;if(M.x>ce&&M.x<G&&M.y>Y&&M.y<se){let te=[[M.x-ce,{x:ce,y:M.y}],[G-M.x,{x:G,y:M.y}],[M.y-Y,{x:M.x,y:Y}],[se-M.y,{x:M.x,y:se}]];te.sort((_e,Te)=>_e[0]-Te[0]),M=te[0][1]}}return M}h.blocked=x=>{let M=ae(x);return Math.hypot(M.x-x.x,M.y-x.y)>1e-6},h.clampToBounds=J;let W={startCast:m,emit:u,engage:U,clampToBounds:J};return h}function cc(i){return Math.round(i*1e3)/1e3}var Cu,DM,Mp=At(()=>{Su();Au();_p();Cu=new Set(["stun","knockdown","daze"]),DM=.45});function bp(i){let e={def:i,state:"available",progress:0};return e.accept=()=>e.state!=="available"?!1:(e.state="active",!0),e.onEvents=(t,n,s)=>{let r=[];if(e.state!=="active")return r;let o=i.objective;for(let a of n){if(a.type!=="death"||o.type!=="kill")continue;let c=t.get(a.id);if(!(!c||c.kind!=="mob"||c.defId!==o.mob)&&!(a.by!==s&&!c.threat?.has?.(s)&&!c._taggedBy?.has?.(s))&&(e.progress=Math.min(o.count,e.progress+1),r.push({type:"progress",progress:e.progress}),e.progress>=o.count)){e.state="ready",r.push({type:"ready"});break}}return r},e.turnIn=()=>e.state!=="ready"?!1:(e.state="done",!0),e}var wp=At(()=>{});function Ep(i){let e=oc(1337),t=i.river,n=[{x:-13,y:17,w:7,d:5.5,rot:.08,roof:"thatch",h:3.2},{x:13,y:21,w:6.5,d:5,rot:-.1,roof:"slate",h:3.4},{x:-10,y:29,w:6,d:5,rot:.2,roof:"slate",h:3},{x:15,y:31,w:7.5,d:5.5,rot:-.05,roof:"thatch",h:3.6},{x:-22,y:23,w:5.5,d:4.5,rot:.35,roof:"thatch",h:2.9},{x:24,y:13,w:5,d:4.5,rot:-.3,roof:"slate",h:2.8}],s=[{type:"well",x:-4,y:17,r:1},{type:"stall",x:8,y:11.5,rot:-.4,r:1.4},{type:"cart",x:-7,y:9,rot:.6,r:1.2},{type:"hay",x:-17,y:10,r:1},{type:"hay",x:-15.5,y:8.4,r:.8},{type:"barrels",x:9,y:17,r:.7},{type:"crates",x:17,y:16,r:.8},{type:"barrels",x:-9,y:22,r:.7},{type:"campfire",x:2,y:19.5,r:.6},{type:"banner",x:6,y:13,r:.25},{type:"banner",x:-2.6,y:4.5,r:.2},{type:"banner",x:2.6,y:4.5,r:.2},{type:"signpost",x:3.2,y:6.5,r:.2},{type:"denrocks",x:-1,y:-32,r:2.4}],r=[{x1:-30,y1:6,x2:-19,y2:6},{x1:-30,y1:6,x2:-30,y2:14},{x1:19,y1:6,x2:32,y2:6},{x1:32,y1:6,x2:32,y2:2.5}],o=[],a=[],c=(u,d)=>{if(Math.abs(d-t.y)<t.halfWidth+2||Math.abs(u)<4.5&&d>-40)return!1;if(d>4&&Math.abs(u)<34&&d<36){for(let f of n)if(Math.hypot(u-f.x,d-f.y)<Math.max(f.w,f.d)*.8+2)return!1;for(let f of s)if(Math.hypot(u-f.x,d-f.y)<f.r+2.5)return!1;if(Math.hypot(u,d-16)<9)return!1}for(let f of i.mobs)if(Math.hypot(u-f.pos.x,d-f.pos.y)<(f.mob==="gnarlwood_brute"?9:4))return!1;for(let f of o)if(Math.hypot(u-f.x,d-f.y)<f.r*2+1.2)return!1;return!0};for(let u=0;u<260;u++){let d=e.int(0,3),f=i.bounds,m,y,g=e.range(-1,7);d===0?(m=e.range(f.minX-6,f.maxX+6),y=f.minY-g):d===1?(m=e.range(f.minX-6,f.maxX+6),y=f.maxY+g):d===2?(m=f.minX-g,y=e.range(f.minY-6,f.maxY+6)):(m=f.maxX+g,y=e.range(f.minY-6,f.maxY+6)),!(d===0&&Math.abs(m)<6)&&c(m,y)&&o.push({x:m,y,r:.7,s:e.range(.9,1.5),kind:e.chance(.45)?"pine":"oak",seed:e.int(0,999)})}for(let u=0;u<140&&o.length<330;u++){let d=e.range(-40,40),f=e.range(-42,32);c(d,f)&&!(f>4&&Math.abs(d)<26)&&o.push({x:d,y:f,r:.6,s:e.range(.8,1.3),kind:e.chance(.35)?"pine":"oak",seed:e.int(0,999)})}for(let u=0;u<70;u++){let d=e.range(-42,42),f=e.range(-44,32),m=e.range(.35,1.3);c(d,f)&&a.push({x:d,y:f,r:m,seed:e.int(0,999),solid:m>.8})}let l=[],h=80;l.push({minX:-h,maxX:-t.bridgeHalfWidth,minY:t.y-t.halfWidth,maxY:t.y+t.halfWidth}),l.push({minX:t.bridgeHalfWidth,maxX:h,minY:t.y-t.halfWidth,maxY:t.y+t.halfWidth});for(let u of n)l.push({minX:u.x-u.w/2,maxX:u.x+u.w/2,minY:u.y-u.d/2,maxY:u.y+u.d/2});for(let u of s)["banner","signpost","campfire"].includes(u.type)||l.push({x:u.x,y:u.y,r:u.r});for(let u of o)l.push({x:u.x,y:u.y,r:.45*u.s});for(let u of a)u.solid&&l.push({x:u.x,y:u.y,r:u.r*.8});return{houses:n,props:s,fences:r,trees:o,rocks:a,obstacles:l}}var Sp=At(()=>{Su()});var Ap,Tp=At(()=>{Ap={_doc:"Global combat rules. Units: metres, seconds, degrees. Read by every engine; never hard-code these numbers in engine code.",armorConstant:500,critChance:.1,critMultiplier:1.5,outOfCombatDelay:5,outOfCombatHpRegenPctPerSec:.04,playerRespawnDelay:5,graveyard:{x:0,y:14},bodyRadius:{player:.45},perfectBlockManaRefund:15}});var cs,Rp=At(()=>{cs={_doc:"Sword and shield warrior (tank). All numbers are first-pass and tuned by tools/balance.mjs. 'requires' names the item a skill needs (sword or shield); without the sword the auto attack falls back to unarmedAttack.",id:"warrior_sword_shield",name:"Warrior",weapon:"Sword and shield",role:"Tank",stats:{maxHp:520,maxMana:100,armor:300,moveSpeed:4.5,manaRegenInCombat:2.5,manaRegenOutOfCombat:12,radius:.45},autoAttack:{id:"sword_swing",name:"Sword swing",interval:1.6,range:2.6,damage:24,spread:.12,manaOnHit:4,windup:.3,requires:"sword"},abilities:[{id:"cleaving_strike",slot:1,name:"Cleaving Strike",icon:"cleave",tooltip:"A wide sword arc that hits everything in front of you.",cost:{mana:12},cooldown:4,windup:.25,recovery:.2,range:3.2,aim:"target",shape:{type:"cone",radius:3.2,angle:120},effects:[{type:"damage",base:46,spread:.1}],requires:"sword"},{id:"shield_bash",slot:2,name:"Shield Bash",icon:"bash",tooltip:"Slam your shield into the enemy. Interrupts a spell being cast and leaves the enemy stunned and exposed.",cost:{mana:15},cooldown:10,windup:.12,recovery:.2,range:3,aim:"target",requiresTarget:!0,shape:{type:"single"},effects:[{type:"damage",base:16,spread:.1},{type:"interrupt",onSuccess:[{type:"status",status:"stun",duration:1.5},{type:"status",status:"exposed",duration:4}]},{type:"status",status:"daze",duration:.5,ifNotInterrupted:!0}],requires:"shield"},{id:"bulwark",slot:3,name:"Bulwark",icon:"bulwark",tooltip:"Raise your shield for 1.5 seconds. Blocks 60% of damage from the front. Block in the first moment of a hit for a Perfect Block: no damage, the enemy staggers and you regain mana.",cost:{mana:6},cooldown:7,windup:0,recovery:0,range:0,aim:"none",shape:{type:"self"},effects:[{type:"status",status:"block",duration:1.5,reduction:.6,arc:180,perfectWindow:.4}],requires:"shield"},{id:"vanguard_charge",slot:4,name:"Vanguard Charge",icon:"charge",tooltip:"Rush up to 9 metres to your target, or forward. You cannot be hit while charging. Use it to close in or to escape a danger zone.",cost:{mana:18},cooldown:12,windup:0,recovery:.1,range:9,aim:"target_or_forward",shape:{type:"dash",distance:9,speed:28},effects:[{type:"damage",base:22,spread:.1,onArrival:!0}],requires:"sword"},{id:"challenging_roar",slot:5,name:"Challenging Roar",icon:"roar",tooltip:"A battle cry. Forces nearby enemies to attack you for 4 seconds and wraps you in a shield that absorbs damage equal to 18% of your health.",cost:{mana:25},cooldown:25,windup:.2,recovery:.2,range:8,aim:"none",shape:{type:"circle",radius:8,at:"self"},effects:[{type:"taunt",duration:4},{type:"absorb",pctMaxHp:.18,duration:8,self:!0}],requires:"shield"}],unarmedAttack:{id:"fist",name:"Punch",interval:1.4,range:1.9,damage:7,spread:.15,manaOnHit:2,windup:.25}}});var Qn,Cp=At(()=>{Qn={_doc:"Tutorial mob. Our own design: a lean grey-brown forest wolf with a ridge of moss and bramble thorns along its spine and amber eyes. Hunts in pairs. Two readable attacks: a quick Bite and a telegraphed Lunge you can sidestep (or Shield Bash once you have the shield).",id:"mossback_wolf",name:"Mossback Wolf",rank:"Normal",level:1,stats:{maxHp:210,armor:40,moveSpeed:4.9,radius:.6},ai:{aggroRadius:7,noticeDelay:.6,wanderRadius:3.5,wanderPause:[1.5,4],wanderSpeedFactor:.3,leashRadius:22,outOfReachEvadeTime:7,evadeSpeedFactor:1.6,meleeRange:1.9,minGapBetweenAttacks:.7,respawnDelay:25,corpseTime:6},abilities:[{id:"wolf_bite",name:"Bite",tooltip:"A quick snap at whoever is in front of it.",cooldown:2,windup:.45,recovery:.45,range:2,aim:"target",interruptible:!1,telegraph:"cone",shape:{type:"cone",radius:2.1,angle:80},effects:[{type:"damage",base:17,spread:.15}],use:{maxDistance:1.8},priority:1},{id:"wolf_lunge",name:"Lunge",tooltip:"Crouches, then leaps at the spot you were standing on. Step aside, or Shield Bash it while it crouches.",cooldown:8,windup:.95,recovery:.6,range:7,aim:"target_ground",interruptible:!0,telegraph:"circle",shape:{type:"circle",radius:1.5,at:"aim"},effects:[{type:"damage",base:32,spread:.1},{type:"leap",self:!0,stopShort:.9}],use:{minDistance:3,maxDistance:7,minFightTime:1},priority:2}],loot:[{item:"mossy_pelt",name:"Mossy Wolf Pelt",chance:.8,min:1,max:1},{item:"wolf_fang",name:"Wolf Fang",chance:.3,min:1,max:2}]}});var xn,Ip=At(()=>{xn={_doc:"First test mob. Every attack has a readable warning (telegraph) whose length is set here.",id:"gnarlwood_brute",name:"Gnarlwood Brute",rank:"Elite",level:1,stats:{maxHp:850,armor:150,moveSpeed:3.6,radius:.9},ai:{aggroRadius:9,noticeDelay:.5,wanderRadius:4,wanderPause:[2,4.5],wanderSpeedFactor:.35,leashRadius:30,outOfReachEvadeTime:10,evadeSpeedFactor:1.8,meleeRange:2.9,minGapBetweenAttacks:.5,respawnDelay:20,corpseTime:8},abilities:[{id:"bark_swipe",name:"Bark Swipe",tooltip:"A sweeping backhand with the root fist. Short warning, small cone in front.",cooldown:2.6,windup:.75,recovery:.55,range:3.3,aim:"target",interruptible:!1,telegraph:"cone",shape:{type:"cone",radius:3.3,angle:100},effects:[{type:"damage",base:40,spread:.1}],use:{maxDistance:3},priority:1},{id:"root_slam",name:"Root Slam",tooltip:"Raises the giant fist and slams the ground around itself. Long warning. Cannot be interrupted: get out or block.",cooldown:9,windup:1.4,recovery:1,range:0,aim:"self",interruptible:!1,telegraph:"circle",shape:{type:"circle",radius:3.6,at:"self"},effects:[{type:"damage",base:110,spread:.05},{type:"status",status:"knockdown",duration:.8}],use:{maxDistance:3,minFightTime:4},priority:2},{id:"grasping_roots",name:"Grasping Roots",tooltip:"Calls roots up under a far-away target. Interruptible: Shield Bash it, or step out of the circle.",cooldown:11,windup:1.3,recovery:.6,range:13,aim:"target_ground",interruptible:!0,telegraph:"circle",shape:{type:"circle",radius:2.2,at:"aim"},effects:[{type:"damage",base:30,spread:.1},{type:"status",status:"root",duration:2}],use:{minDistance:4.5,maxDistance:13},priority:3},{id:"sap_frenzy",name:"Sap Frenzy",tooltip:"Below 35% health it roars and its cracks burn red: attacks come 20% faster and hit 20% harder. Interrupt the roar to delay it.",cooldown:8,windup:1.2,recovery:.3,range:0,aim:"none",interruptible:!0,telegraph:"self",shape:{type:"self"},effects:[{type:"status",status:"enraged",duration:9999,speed:1.2,damage:1.2}],use:{belowHpPct:.35,once:!0},priority:4}],loot:[{item:"gnarled_heartwood",name:"Gnarled Heartwood",chance:1,min:1,max:2},{item:"ember_sap",name:"Ember Sap",chance:.35,min:1,max:1}]}});var vt,Pp=At(()=>{vt={_doc:"Starting area: Brightwater Hamlet. Map units are metres, x = east, y = south. Engines read the layout, spawns and quest from here; nothing about the quest is hard-coded in engine code.",id:"brightwater_hamlet",name:"Brightwater Hamlet",bounds:{minX:-44,maxX:44,minY:-46,maxY:34},playerStart:{x:0,y:24},graveyard:{x:0,y:20},startGear:[],river:{y:0,halfWidth:2.6,bridgeHalfWidth:2},npcs:[{id:"warden_brannoc",name:"Warden Brannoc",title:"Hamlet Warden",pos:{x:4,y:14},facing:-2.4,talkRange:3.6}],mobs:[{mob:"mossback_wolf",pos:{x:-10,y:-12}},{mob:"mossback_wolf",pos:{x:-7,y:-14}},{mob:"mossback_wolf",pos:{x:9,y:-17}},{mob:"mossback_wolf",pos:{x:12,y:-15}},{mob:"mossback_wolf",pos:{x:-3,y:-27}},{mob:"mossback_wolf",pos:{x:1,y:-29}},{mob:"gnarlwood_brute",pos:{x:26,y:-34},optional:!0}],items:{sword:{name:"Warden's Longsword",kind:"weapon",text:"A plain, well-kept blade from the hamlet armoury. Unlocks Cleaving Strike and Vanguard Charge."},shield:{name:"Brightwater Heater Shield",kind:"offhand",text:"Teal and gold, the hamlet's colours. Unlocks Shield Bash, Bulwark and Challenging Roar."}},quest:{id:"wolves_at_the_ford",name:"Wolves at the Ford",giver:"warden_brannoc",offer:["You there! Good timing. Mossback wolves have come down from the hills and crossed our ford. They've already taken two sheep.","I can't leave the hamlet. Take this sword, cross the bridge to the north and thin the pack. Five wolves should send the rest running."],accept:"Take the sword",giveOnAccept:"sword",objective:{type:"kill",mob:"mossback_wolf",count:5,text:"Mossback Wolves slain"},progressHint:"The wolves roam the meadow north of the river. Cross the bridge.",turnIn:["Five of them? Ha! The ford is safe again, and the sheep thank you.","A sword alone won't keep you alive out there. Take this shield. Raise it just before a blow lands, and slam it into anything that tries something clever."],complete:"Take the shield",reward:"shield",after:"The road beyond the hamlet is yours now. If you want a real fight, an old Gnarlwood Brute sleeps in the clearing to the north-east. Bring your shield."}}});function ei(i){let e=i;return()=>(e=e*16807%2147483647,(e-1)/2147483646)}function Lp(i=512){let e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=ei(7);t.fillStyle="#68863f",t.fillRect(0,0,i,i);for(let s=0;s<40;s++){let r=n()*i,o=n()*i,a=30+n()*90,c=["#729346","#5c7a37","#7d9a4a","#617f3a","#86a052"][Math.floor(n()*5)];for(let[l,h]of[[0,0],[i,0],[-i,0],[0,i],[0,-i]]){let u=t.createRadialGradient(r+l,o+h,0,r+l,o+h,a);u.addColorStop(0,c),u.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=u,t.beginPath(),t.arc(r+l,o+h,a,0,Math.PI*2),t.fill()}}for(let s=0;s<5e3;s++){let r=n()*i,o=n()*i,a=3+n()*7;t.strokeStyle=n()<.55?`rgba(${170+n()*30},${200+n()*30},${100+n()*30},0.30)`:"rgba(38,60,26,0.28)",t.lineWidth=1+n()*1.5,t.beginPath(),t.moveTo(r,o),t.lineTo(r+(n()-.5)*4,o-a),t.stroke()}for(let s=0;s<26;s++)t.fillStyle=["#f3e7a1","#e9b7d0","#ffffff"][s%3],t.beginPath(),t.arc(n()*i,n()*i,1.6,0,Math.PI*2),t.fill();return e}function en(i,e,t,n,s,r=.1,o=Math.random){let a=i.attributes.position,c=new Float32Array(a.count*3),l=new Se(e),h=new Se(t),u=new Se;for(let d=0;d<a.count;d++){let f=Bt.clamp((a.getY(d)-n)/(s-n),0,1);u.copy(h).lerp(l,f);let m=1+(o()-.5)*r;c.set([u.r*m,u.g*m,u.b*m],d*3)}return i.setAttribute("color",new gt(c,3)),i}function Dp(i,{shape:e,center:t,dir:n,windup:s,color:r="#ff6a1a"}){let o=new nt;o.position.set(t.x,.03,t.y);let a;if(e.type==="cone"){let d=e.angle*Math.PI/180;a=new ri(e.radius,40,-d/2,d),o.rotation.y=-n}else a=new ri(e.radius,64);let c=new mn({vertexShader:kM,fragmentShader:HM,transparent:!0,depthWrite:!1,uniforms:{progress:{value:0},color:{value:new Se(r)},alpha:{value:1},edgeW:{value:e.type==="cone"?.05:.06}}}),l=new $e(a,c);if(l.rotation.x=-Math.PI/2,l.renderOrder=2,o.add(l),e.type==="cone"){let d=e.angle*Math.PI/180;for(let f of[-1,1]){let m=new $e(new qt(e.radius,.07),new Et({color:r,transparent:!0,opacity:.9,depthWrite:!1}));m.rotation.x=-Math.PI/2,m.rotation.z=f*d/2,m.position.set(Math.cos(f*d/2)*e.radius/2,.005,-Math.sin(f*d/2)*e.radius/2),o.add(m)}}i.add(o);let h=performance.now(),u=-1;return{update(d){c.uniforms.progress.value=Math.min(1,d)},impact(){u=performance.now(),c.uniforms.progress.value=1},tick(){if(u<0)return!0;let d=(performance.now()-u)/260;return c.uniforms.alpha.value=Math.max(0,1-d),o.children.forEach(f=>{f!==l&&(f.material.opacity=Math.max(0,.9-d))}),d>=1?(i.remove(o),a.dispose(),c.dispose(),!1):!0},remove(){u=performance.now()-150}}}function Nr(i,e,{radius:t=3,color:n="#e8c48a",life:s=.45}={}){let r=new Rr(.6,1,48),o=new Et({color:n,transparent:!0,opacity:.85,depthWrite:!1,side:Rt}),a=new $e(r,o);a.rotation.x=-Math.PI/2,a.position.set(e.x,.06,e.y),i.add(a);let c=performance.now();return{tick(){let l=(performance.now()-c)/1e3/s;return a.scale.setScalar(.3+l*t),o.opacity=.85*(1-l),l>=1?(i.remove(a),r.dispose(),o.dispose(),!1):!0}}}function Up(i,e,t){let n=new nt;n.position.set(e.x,0,e.y),i.add(n);let s=new lt({color:"#5a3d24",flatShading:!0});for(let o=0;o<9;o++){let a=o/9*Math.PI*2,c=t*(.3+Math.random()*.6),l=new $e(new It(.16,1.5,5),s);l.position.set(Math.cos(a)*c,-.8,Math.sin(a)*c),l.rotation.set((Math.random()-.5)*.6,0,(Math.random()-.5)*.6),l.castShadow=!0,n.add(l)}let r=performance.now();return{tick(){let o=(performance.now()-r)/1e3,a=Math.min(1,o/.15),c=Math.max(0,(o-1.6)/.4);return n.position.y=(a-c)*.8-.1,o>2?(i.remove(n),!1):!0}}}var kM,HM,Iu=At(()=>{ci();kM="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",HM=`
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
}`});function zM(i,e,t){return Math.sin(i*3.1+e*1.7)*.5+Math.sin(e*4.3+t*2.9)*.3+Math.sin(t*5.7+i*2.3)*.2}function GM(i=512,e=512){let t=document.createElement("canvas");t.width=i,t.height=e;let n=t.getContext("2d"),s=n.createLinearGradient(0,0,0,e);s.addColorStop(0,"#a37a52"),s.addColorStop(.5,"#6e4c30"),s.addColorStop(1,"#3e2a19"),n.fillStyle=s,n.fillRect(0,0,i,e);for(let r=0;r<260;r++){let o=Math.random()*i,a=Math.random()*e,c=30+Math.random()*120;n.strokeStyle=Math.random()<.5?"rgba(40,24,12,0.55)":"rgba(160,120,80,0.35)",n.lineWidth=2+Math.random()*6,n.beginPath(),n.moveTo(o,a),n.bezierCurveTo(o+8,a+c*.3,o-8,a+c*.6,o+3,a+c),n.stroke()}return t}function VM(i=512,e=512){let t=document.createElement("canvas");t.width=i,t.height=e;let n=t.getContext("2d");n.fillStyle="#000",n.fillRect(0,0,i,e),n.lineCap="round";for(let s=0;s<26;s++){let r=Math.random()*i,o=e*(.15+Math.random()*.7);n.strokeStyle="#ff9a2e",n.shadowColor="#ffcf6a",n.shadowBlur=10,n.lineWidth=5+Math.random()*6,n.beginPath(),n.moveTo(r,o);for(let a=0;a<6;a++)r+=(Math.random()-.5)*40,o+=12+Math.random()*22,n.lineTo(r,o);n.stroke()}return t}function Np(i,e,t,n,s,r=.06){let o=i.attributes.position,a=new Float32Array(o.count*3),c=new Se(e),l=new Se(t),h=new Se;for(let u=0;u<o.count;u++){let d=Bt.clamp((o.getY(u)-n)/(s-n),0,1);h.copy(l).lerp(c,d);let f=1+(Math.random()-.5)*r;a.set([h.r*f,h.g*f,h.b*f],u*3)}return i.setAttribute("color",new gt(a,3)),i}function ls(i,e,t=1){let n=i.attributes.position,s=new P;for(let r=0;r<n.count;r++){s.fromBufferAttribute(n,r);let o=zM(s.x*t,s.y*t,s.z*t);s.multiplyScalar(1+o*e),n.setXYZ(r,s.x,s.y,s.z)}return i.computeVertexNormals(),i}function Pu(){let i=new nt,e=new nt;i.add(e);let t=new an(GM());t.colorSpace=at;let n=new an(VM());n.colorSpace=at;let s=new Se("#ff8a1e"),r=new Je({map:t,emissiveMap:n,emissive:s.clone(),emissiveIntensity:.75,roughness:.95,flatShading:!0}),o=new Je({map:t,roughness:.95,flatShading:!0,emissive:new Se("#000")}),a=new Je({vertexColors:!0,roughness:1,flatShading:!0}),c=new Je({vertexColors:!0,roughness:.9,flatShading:!0}),l=new Et({color:"#ffcf5a"}),h=[r,o,a,c],u=(F,z,K,j=[0,0,0],J=[0,0,0],ae=[1,1,1])=>{let W=new $e(F,z);return W.position.set(...j),W.rotation.set(...J),W.scale.set(...ae),W.castShadow=!0,W.receiveShadow=!0,K.add(W),W},d=new nt;d.position.set(0,1.25,0),e.add(d);let f=u(ls(new ze(1,20,16),.12,1.3),r,d,[0,.55,0],[.35,0,0],[1.05,1.25,.9]),m=Np(ls(new ze(1.02,18,10,0,Math.PI*2,0,Math.PI*.3),.2,2.2),"#9bb84a","#46702a",.5,1,.2);u(m,a,d,[0,.5,-.35],[-.35,0,0],[.95,1.1,.9]);for(let[F,z,K,j]of[[-.35,1.55,-.45,.28],[.3,1.45,-.6,.22],[.05,1.75,-.2,.18]])u(Np(ls(new Zn(1,0),.1),"#b9b3a2","#5c5a54",-1,1),c,d,[F,z,K],[F,z,K],[j,j*.8,j]);let y=new Je({color:"#d9c7a0",roughness:.8,flatShading:!0});for(let[F,z,K,j]of[[.5,1.35,-.35,.16],[.62,1.2,-.2,.11],[-.55,1.25,-.3,.13]])u(new ot(.03*j*10,.04*j*10,j*1.2,6),y,d,[F,z-j*.4,K]),u(new ze(j,8,5,0,Math.PI*2,0,Math.PI/2),y,d,[F,z,K]);let g=new nt;g.position.set(0,.95,.75),d.add(g),u(ls(new Zn(.42,1),.12,2),r,g,[0,0,0],[0,0,0],[1.1,.85,1]),u(new je(.85,.16,.3),o,g,[0,.2,.22],[.3,0,0]);let p=[];for(let F of[-.16,.16])p.push(u(new ze(.065,8,6),l,g,[F,.06,.38]));for(let F=0;F<5;F++)u(new It(.05,.18,4),o,g,[-.2+F*.1,-.22,.32],[Math.PI,0,0]);let _=new nt;_.position.set(-.95,1.05,.15),d.add(_),u(ls(new ot(.38,.3,1.1,9,3),.1,2),r,_,[0,-.5,0]);let b=new nt;b.position.set(0,-1.05,0),_.add(b),u(ls(new ot(.42,.5,1,9,3),.12,2),r,b,[0,-.45,0]);let v=u(ls(new ai(.8,1),.16,1.8),r,b,[0,-1.2,.05]);for(let F=0;F<7;F++){let z=F/7*Math.PI*2;u(new It(.12,.5,5),o,b,[Math.cos(z)*.62,-1.2+Math.sin(z*2)*.2,Math.sin(z)*.62],[Math.sin(z)*1.2,0,-Math.cos(z)*1.2])}u(m.clone(),a,_,[0,.05,0],[0,0,.3],[.45,.4,.45]);let O=new nt;O.position.set(.85,1,.25),d.add(O),u(new ot(.2,.16,.8,7),o,O,[0,-.38,0]);let I=new nt;I.position.set(0,-.75,0),O.add(I),u(new ot(.16,.13,.7,7),o,I,[0,-.3,0]);for(let F=0;F<3;F++)u(new It(.06,.38,4),o,I,[-.1+F*.1,-.78,.06],[Math.PI,0,(F-1)*.25]);let D=[];for(let F of[-.45,.45]){let z=new nt;z.position.set(F,1.15,0),e.add(z),u(ls(new ot(.3,.42,1.15,8,2),.08,2),o,z,[0,-.6,0]);for(let K=0;K<4;K++){let j=-.9+K*.6;u(new It(.11,.6,5),o,z,[Math.sin(j)*.38,-1.08,Math.cos(j)*.38],[Math.cos(j)*1.25,0,-Math.sin(j)*1.25])}D.push(z)}let U=new Kn("#ff8a1e",0,6,2);U.position.set(0,1.8,.8),e.add(U),i.scale.setScalar(1.15);let E={walk:0,flash:0,glow:.8,enraged:!1,deadT:-1,stun:0,hitShake:0,eyes:p},w={body:d.rotation.clone(),armR:_.rotation.clone(),foreR:b.rotation.clone(),armL:O.rotation.clone(),head:g.rotation.clone()};function N(F,z){let K=W=>W*W*(3-2*W);d.rotation.copy(w.body),_.rotation.copy(w.armR),b.rotation.copy(w.foreR),O.rotation.copy(w.armL),g.rotation.copy(w.head),e.position.set(0,0,0),e.rotation.set(0,0,0),d.position.y=1.25;let j=z.enraged?1.6:.75;if(z.moving){E.walk+=F*(z.fast?9:5);let W=E.walk;D[0].rotation.x=Math.sin(W)*.45,D[1].rotation.x=-Math.sin(W)*.45,e.position.y=Math.abs(Math.sin(W))*.08,d.rotation.z=Math.sin(W)*.06,_.rotation.x=-Math.sin(W)*.25,O.rotation.x=Math.sin(W)*.35}else{D[0].rotation.x=D[1].rotation.x=0;let W=Math.sin(performance.now()/600)*.03;d.position.y=1.25+W,_.rotation.z=W}let J=z.cast;if(J){let W=K(Math.min(1,J.progress));if(J.abilityId==="root_slam")if(J.phase==="windup")_.rotation.x=-2.6*W,_.rotation.z=-.3*W,b.rotation.x=-.6*W,d.rotation.x=.35-.5*W,e.position.y=.15*W,O.rotation.x=-1.2*W,j=1+3*W;else{let x=Math.min(1,J.recoveryT/.12);_.rotation.x=-2.6+3.4*x,d.rotation.x=-.15+.75*x,b.rotation.x=-.6+.6*x,j=2.5*(1-x)+.8}else if(J.abilityId==="bark_swipe")if(J.phase==="windup")_.rotation.y=1.1*W,_.rotation.z=-1.1*W,d.rotation.y=.6*W,j=.8+1.6*W;else{let x=Math.min(1,J.recoveryT/.1);_.rotation.z=-1.1+.4*x,_.rotation.y=1.1-2.4*x,d.rotation.y=.6-1.1*x}else J.abilityId==="grasping_roots"?J.phase==="windup"&&(_.rotation.x=.5*W,O.rotation.x=.6*W,d.rotation.x=.35+.35*W,e.position.y=-.15*W,j=.8+2*W):J.abilityId==="sap_frenzy"&&J.phase==="windup"&&(_.rotation.z=-1*W,O.rotation.z=1.2*W,d.rotation.x=.35-.7*W,g.rotation.x=-.6*W,j=1+3*W,e.position.x=Math.sin(performance.now()/25)*.03*W)}if(z.stunned&&(e.rotation.z=Math.sin(performance.now()/90)*.08,d.rotation.x=.6,j=.3),E.hitShake>0&&(E.hitShake-=F,e.position.x+=Math.sin(performance.now()/15)*.05),z.dead){E.deadT<0&&(E.deadT=0),E.deadT+=F;let W=Math.min(1,E.deadT/.9);e.rotation.x=-K(W)*1.45,e.position.y=-K(W)*.6-Math.max(0,E.deadT-6)*.4,j=0}else E.deadT=-1;E.glow+=(j-E.glow)*Math.min(1,F*10);let ae=z.enraged?new Se("#ff3a1e"):new Se("#ff8a1e");r.emissive.copy(ae),r.emissiveIntensity=E.glow,U.color.copy(ae),U.intensity=Math.max(0,E.glow-.8)*6,l.color.set(z.enraged?"#ff5533":"#ffcf5a"),E.flash>0?(E.flash-=F,r.emissive.set("#ffffff"),r.emissiveIntensity=.9,o.emissive.set("#ffffff"),o.emissiveIntensity=.5):(o.emissive.set("#000"),o.emissiveIntensity=0)}return{root:i,update:N,flash:()=>{E.flash=.08,E.hitShake=.12},height:3.2}}var Op=At(()=>{ci()});var Or,Fr,Fp,Bp=At(()=>{Or=(i,e,t)=>`<defs><radialGradient id="${i}" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="${e}"/><stop offset="1" stop-color="${t}"/></radialGradient></defs>`,Fr=i=>`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${i}</svg>`,Fp={cleave:Fr(`${Or("gc","#5a3a2a","#1c120d")}<rect width="64" height="64" fill="url(#gc)"/>
    <path d="M10 50 C 18 20, 44 10, 56 14" stroke="#ffd27a" stroke-width="5" fill="none" stroke-linecap="round" opacity=".55"/>
    <path d="M14 46 C 22 24, 42 16, 52 18" stroke="#fff3d0" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <g transform="rotate(-40 32 34)"><rect x="29" y="8" width="7" height="34" rx="2" fill="#cfd8e6"/><rect x="31.5" y="8" width="2" height="34" fill="#8fa3bd"/><path d="M29 8 L32.5 2 L36 8Z" fill="#e6edf6"/>
    <rect x="22" y="41" width="21" height="5" rx="2" fill="#d9a632"/><rect x="30" y="46" width="5" height="10" fill="#6b3f22"/><circle cx="32.5" cy="58" r="3" fill="#d9a632"/></g>`),bash:Fr(`${Or("gb","#3c4f63","#141c25")}<rect width="64" height="64" fill="url(#gb)"/>
    <g stroke="#ffcf6a" stroke-width="3" stroke-linecap="round"><path d="M50 14 L58 8"/><path d="M54 26 L62 24"/><path d="M44 8 L46 1"/></g>
    <circle cx="28" cy="36" r="20" fill="#2f7f86" stroke="#d9a632" stroke-width="4"/><circle cx="28" cy="36" r="7" fill="#d9a632"/><circle cx="26" cy="34" r="2.5" fill="#fff3c4"/>
    <path d="M28 18 L28 54 M10 36 L46 36" stroke="#1f5b61" stroke-width="2"/>`),bulwark:Fr(`${Or("gw","#3a5a6a","#0f1a22")}<rect width="64" height="64" fill="url(#gw)"/>
    <path d="M32 6 L54 14 L52 34 C 50 46, 42 54, 32 59 C 22 54, 14 46, 12 34 L10 14Z" fill="#2f7f86" stroke="#d9a632" stroke-width="3.5"/>
    <path d="M32 12 L48 18 L46 33 C 44 42, 39 48, 32 52Z" fill="#43a2a8" opacity=".6"/>
    <path d="M24 30 L32 22 L40 30 L32 44Z" fill="#7ff0ff" opacity=".9"/><circle cx="32" cy="32" r="22" fill="none" stroke="#9ff6ff" stroke-width="1.5" opacity=".5"/>`),charge:Fr(`${Or("gh","#6a3a1a","#1d0f08")}<rect width="64" height="64" fill="url(#gh)"/>
    <g stroke="#ffd27a" stroke-width="3" stroke-linecap="round" opacity=".8"><path d="M6 22 H24"/><path d="M4 32 H20"/><path d="M8 42 H24"/></g>
    <path d="M22 20 L44 20 L44 12 L60 32 L44 52 L44 44 L22 44Z" fill="#f2b84b" stroke="#fff0c4" stroke-width="2"/>`),roar:Fr(`${Or("gr","#6a1e1e","#1c0707")}<rect width="64" height="64" fill="url(#gr)"/>
    <g fill="none" stroke="#ffcf6a" stroke-width="3" stroke-linecap="round"><path d="M40 20 A16 16 0 0 1 40 44"/><path d="M47 13 A26 26 0 0 1 47 51" opacity=".75"/><path d="M54 7 A35 35 0 0 1 54 57" opacity=".45"/></g>
    <path d="M10 22 C 14 12, 30 12, 34 22 L34 42 C 30 52, 14 52, 10 42Z" fill="#c9cfd6" stroke="#d9a632" stroke-width="3"/>
    <path d="M14 30 H30 M14 30 L18 40 L22 32 L26 40 L30 30" stroke="#1c0707" stroke-width="3" fill="#3a0c0c"/>`),sword:Fr(`${Or("gs","#4a4a4a","#151515")}<rect width="64" height="64" fill="url(#gs)"/><g transform="rotate(45 32 32)"><rect x="29" y="6" width="6" height="36" fill="#cfd8e6"/><rect x="22" y="41" width="20" height="5" fill="#d9a632"/><rect x="30" y="46" width="4" height="10" fill="#6b3f22"/></g>`)}});function kp(){let i=null,e=null,t=null,n=()=>{if(i)return!0;try{i=new(window.AudioContext||window.webkitAudioContext),e=i.createGain(),e.gain.value=.55,e.connect(i.destination),t=i.createBuffer(1,i.sampleRate,i.sampleRate);let a=t.getChannelData(0);for(let c=0;c<a.length;c++)a[c]=Math.random()*2-1;return!0}catch{return!1}},s=()=>i&&i.state==="running";function r(a,{type:c="bandpass",f0:l=1e3,f1:h=l,q:u=1,gain:d=.5,attack:f=.005}={}){let m=i.currentTime,y=i.createBufferSource();y.buffer=t;let g=i.createBiquadFilter();g.type=c,g.Q.value=u,g.frequency.setValueAtTime(l,m),g.frequency.exponentialRampToValueAtTime(Math.max(20,h),m+a);let p=i.createGain();p.gain.setValueAtTime(1e-4,m),p.gain.exponentialRampToValueAtTime(d,m+f),p.gain.exponentialRampToValueAtTime(1e-4,m+a),y.connect(g),g.connect(p),p.connect(e),y.start(m),y.stop(m+a+.05)}function o(a,{type:c="sine",f0:l=200,f1:h=l,gain:u=.4,attack:d=.004}={}){let f=i.currentTime,m=i.createOscillator();m.type=c,m.frequency.setValueAtTime(l,f),m.frequency.exponentialRampToValueAtTime(Math.max(20,h),f+a);let y=i.createGain();y.gain.setValueAtTime(1e-4,f),y.gain.exponentialRampToValueAtTime(u,f+d),y.gain.exponentialRampToValueAtTime(1e-4,f+a),m.connect(y),y.connect(e),m.start(f),m.stop(f+a+.05)}return{resume(){n()&&i.state!=="running"&&i.resume().catch(()=>{})},hit(a=1){s()&&(r(.12,{f0:1800*a,f1:400,q:.8,gain:.5*a}),o(.14,{f0:140*a,f1:60,gain:.5*a}))},hurt(){s()&&(r(.16,{f0:700,f1:200,q:1,gain:.45}),o(.18,{type:"triangle",f0:110,f1:55,gain:.35}))},clang(a=1){if(s()){for(let c of[620,1240,1870,2730])o(.35*a,{type:"sine",f0:c*(.97+Math.random()*.06),f1:c*.98,gain:.12*a});r(.05,{type:"highpass",f0:3e3,gain:.3*a})}},whoosh(a=.7){s()&&r(.22,{f0:400,f1:2200,q:2,gain:.25*a,attack:.06})},boom(a=1){s()&&(o(.7,{f0:90,f1:32,gain:.8*a}),r(.6,{type:"lowpass",f0:900,f1:120,gain:.6*a}))},crack(){s()&&(r(.3,{f0:300,f1:900,q:3,gain:.45}),o(.25,{type:"square",f0:70,f1:50,gain:.12}))},roar(a=1){s()&&(o(.9*a+.2,{type:"sawtooth",f0:85,f1:60,gain:.18*a,attack:.08}),r(.9*a+.2,{f0:300,f1:180,q:1.5,gain:.35*a,attack:.1}))},warn(a=.5){s()&&o(.5,{type:"triangle",f0:70,f1:95,gain:.25*a,attack:.05})},error(){s()&&o(.08,{type:"square",f0:220,f1:200,gain:.08})}}}var Hp=At(()=>{});async function Lu(i,e="warrior.txt",t=4346776){let n=await fetch(e);if(!n.ok)throw new Error(`model ${n.status}`);let s=+n.headers.get("Content-Length")||t,r=n.body.getReader(),o=[],a=0;for(;;){let{done:u,value:d}=await r.read();if(u)break;o.push(d),a+=d.length,i(Math.min(1,a/s))}let c=new TextDecoder().decode(await new Blob(o).arrayBuffer()),l=atob(c.trim()),h=new Uint8Array(l.length);for(let u=0;u<l.length;u++)h[u]=l.charCodeAt(u);return h.buffer}var zp=At(()=>{});function Du(i){let e=new Map,t=new Map,n=i.clone();return Gp(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Gp(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Gp(i.children[n],e.children[n],t)}var Vp=At(()=>{});function Xp(i){if(i.userData.avg)return i.userData.avg;try{let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d");t.drawImage(i.image,0,0,64,64);let n=t.getImageData(0,0,64,64).data,s=0,r=0,o=0,a=0,c=0,l=0;for(let h=0;h<n.length;h+=4)n[h+3]>200&&(c+=n[h]+n[h+1]+n[h+2],l++);c/=Math.max(1,l);for(let h=0;h<n.length;h+=4)n[h+3]>200&&n[h]+n[h+1]+n[h+2]>c&&(s+=n[h],r+=n[h+1],o+=n[h+2],a++);i.userData.avg=new Se().setRGB(s/a/255,r/a/255,o/a/255,at)}catch{i.userData.avg=new Se(.8,.6,.5)}return i.userData.avg}function YM(i,e){for(let t of e){let n=Uu(t),s=i.find(r=>Uu(r.name)===n);if(s)return s}return null}function $M(i,e){let n=i.toLowerCase().match(/^(body|face)_([a-z0-9]+?)(?:_(min|max|neg|pos|down|up))?$/);if(!n)return null;let[,s,r,o]=n,a=null;if(s==="body")a=r==="height"?null:e.sliders[r];else if(e.faceValues[r]!=null)a=e.faceValues[r];else{if(e.faceShapes&&r in qM)return e.faceShapes[r]??0;if(e.facePresets.includes(r))return r===e.facePreset?1:0}return a==null?null:o==="max"||o==="pos"||o==="up"?Math.max(0,(a-.5)*2):o==="min"||o==="neg"||o==="down"?Math.max(0,(.5-a)*2):a}function Yp(i,e,t,n={}){let s=Du(i);s.name="skinned-body",e.root.add(s);let r=C=>{let V=(C.name||"").toLowerCase(),ce=C.clone();if(V.startsWith("skin")){let G=new Se(t.skin);if(ce.map){let Y=Xp(ce.map),se=(Te,we)=>.85*Te/Math.max(.02,we),te=[se(G.r,Y.r),se(G.g,Y.g),se(G.b,Y.b)],_e=Math.min(1,3/Math.max(...te));ce.color.setRGB(te[0]*_e,te[1]*_e,te[2]*_e)}else ce.color.copy(G);ce.roughness=Math.max(ce.roughness??.6,.55)}else if(V.startsWith("iris")||V.startsWith("eye_iris"))ce.color.set(t.eyes);else if(V.startsWith("hair")||V.startsWith("brow")||V.startsWith("beard"))if(ce.map){let G=Xp(ce.map),Y=new Se(t.hair);ce.color.setRGB(Y.r/Math.max(.05,G.r),Y.g/Math.max(.05,G.g),Y.b/Math.max(.05,G.b))}else ce.color.set(t.hair);return ce},o=[];s.traverse(C=>{C.isMesh&&(C.castShadow=!0,C.receiveShadow=!0,C.frustumCulled=!1,C.material=Array.isArray(C.material)?C.material.map(r):r(C.material),o.push(C))}),s.updateMatrixWorld(!0);let a=new pn().setFromObject(s,!0),c=a.max.y-a.min.y;c>.2&&s.scale.multiplyScalar(t.height/c),s.position.y-=a.min.y*(t.height/c);for(let C of o)if(C.morphTargetDictionary)for(let[V,ce]of Object.entries(C.morphTargetDictionary)){let G=$M(V,t);G!=null&&(C.morphTargetInfluences[ce]=G)}let l=[];s.traverse(C=>{C.isBone&&l.push(C)});let h={};for(let[C,V]of Object.entries(Wp))h[C]=YM(l,V);if(!h.hips||!h.upperL||!h.thighL)return console.warn("skinned body: rig not recognised",l.map(C=>C.name)),s.removeFromParent(),null;let u=h.head;e.root.updateMatrixWorld(!0);let d=e.root.getWorldQuaternion(new Nt).invert(),f=new Ve().copy(e.root.matrixWorld).invert(),m=C=>d.clone().multiply(C.getWorldQuaternion(new Nt)),y=C=>C.getWorldPosition(new P).applyMatrix4(f),g=new Map;for(let C of l)g.set(C,{local:C.quaternion.clone(),rs:m(C),pos:C.position.clone()});let p={};for(let C of Object.keys(Wp))p[C]=new Nt;for(let[C,V]of Object.entries(WM)){if(!h[C]||!h[V])continue;let ce=y(h[V]).sub(y(h[C])).normalize();p[C].setFromUnitVectors(ce,new P(0,-1,0))}for(let[C,V]of Object.entries(XM))p[C].copy(p[V]);let _=new Map(Object.entries(h).filter(([,C])=>C).map(([C,V])=>[V,C])),b=h.hips.parent,v=new Ke().setFromMatrix4(new Ve().multiplyMatrices(f,b.matrixWorld)).invert(),O=new P(0,e.hipY*e.S,0);for(let C of[n.hair,n.beard]){if(!C)continue;let V=Du(C),ce=!1;if(V.traverse(G=>{G.isSkinnedMesh&&(ce=!0)}),V.traverse(G=>{G.isMesh&&(G.castShadow=!0,G.frustumCulled=!1,G.material=Array.isArray(G.material)?G.material.map(r):r(G.material),G.material&&!Array.isArray(G.material)&&!/^(hair|brow|beard)/i.test(G.material.name||"")&&G.material.color.set(t.hair))}),ce){let G=new Map(l.map(Y=>[Y.name,Y]));V.traverse(Y=>{if(!Y.isSkinnedMesh)return;let se=Y.skeleton.bones.map(te=>G.get(te.name)??te);Y.bind(new Tr(se,Y.skeleton.boneInverses),Y.bindMatrix)}),s.add(V)}else u&&(s.add(V),s.updateMatrixWorld(!0),u.attach(V))}let I={},D=C=>{let V=new nt;return V.name=`anchor-${C}`,e.root.add(V),I[C]=V,V},U=(C,V)=>{if(!C)return;let ce=I[V]??D(V),G=C.position.clone(),Y=C.quaternion.clone(),se=C.scale.clone();ce.add(C),C.position.copy(G),C.quaternion.copy(Y),C.scale.copy(se)};for(let[C,V]of e.carried)U(C,V);e.rig.traverse(C=>{C.isMesh&&(C.visible=!1)});let E=(C,V)=>({k:C,c:2*Math.sqrt(C)*V,s:null,v:new P}),w=(C,V,ce)=>{if(!C.s||ce<=0)return C.s=V.clone(),C.v.set(0,0,0),new P;let G=Math.max(1,Math.ceil(ce/(1/120))),Y=ce/G;for(let se=0;se<G;se++){let te=V.clone().sub(C.s).multiplyScalar(C.k).addScaledVector(C.v,-C.c);C.v.addScaledVector(te,Y),C.s.addScaledVector(C.v,Y)}return C.s.clone().sub(V)},N=l.filter(C=>/^breast_[lr]$/i.test(Uu(C.name))).map(C=>({b:C,sp:E(150,.18)})),F=[];for(let C of s.children)C.traverse?.(V=>{V.isMesh&&/hair/i.test(V.name)&&!/cap|scalp/i.test(V.name)&&F.push(V)});let z=E(40,.35),K={uSway:{value:new P},uTime:{value:0},uTop:{value:0},uLen:{value:.45}};for(let C of F){C.geometry.computeBoundingBox(),K.uTop.value=C.geometry.boundingBox.max.y-.1,K.uLen.value=Math.max(.2,(C.geometry.boundingBox.max.y-C.geometry.boundingBox.min.y)*.8);let V=C.material;V.onBeforeCompile=ce=>{Object.assign(ce.uniforms,K),ce.vertexShader=`uniform vec3 uSway; uniform float uTime; uniform float uTop; uniform float uLen;
`+ce.vertexShader.replace("#include <skinning_vertex>",`#include <skinning_vertex>
        { float w = clamp((uTop - position.y) / uLen, 0.0, 1.0); w *= w;
          transformed += (uSway + vec3(sin(uTime * 2.1 + position.y * 5.0), 0.0, cos(uTime * 1.7 + position.y * 4.0)) * 0.008) * w; }`)},V.customProgramCacheKey=()=>"hair-sway",V.needsUpdate=!0}let j=new Nt,J=new Nt,ae=new P,W=new Map,x=0;function M(C=0){x+=C,e.root.updateMatrixWorld(!0),d.copy(e.root.getWorldQuaternion(j)).invert(),f.copy(e.root.matrixWorld).invert(),W.clear();let V=se=>{let te=se.parent;if(W.has(te))return W.get(te);let _e=d.clone().multiply(te.getWorldQuaternion(new Nt));return W.set(te,_e),_e},ce=se=>{let te=g.get(se),_e=_.get(se);if(te&&_e){let we=d.clone().multiply(e.joints[_e].getWorldQuaternion(J)).multiply(p[_e]).multiply(te.rs),Ye=V(se).clone().invert().multiply(we);C>0?se.quaternion.slerp(Ye,1-Math.exp(-C*22)):se.quaternion.copy(Ye),W.set(se,V(se).clone().multiply(se.quaternion))}else te&&(se.quaternion.copy(te.local),W.set(se,V(se).clone().multiply(te.local)));for(let Te of se.children)Te.isBone&&ce(Te)},G=e.joints.hips.getWorldPosition(ae).applyMatrix4(f).sub(O);h.hips.position.copy(g.get(h.hips).pos).add(G.applyMatrix3(v));let Y=h.hips;for(;Y.parent&&Y.parent.isBone;)Y=Y.parent;ce(Y),s.updateMatrixWorld(!0);for(let se of N){let te=se.b.parent,_e=te.localToWorld(g.get(se.b).pos.clone()),Te=w(se.sp,_e,C).clampLength(0,.035*s.scale.x),we=new Ve().copy(te.matrixWorld).invert(),Ye=new P().applyMatrix4(we),ee=Te.clone().applyMatrix4(we);se.b.position.copy(g.get(se.b).pos).add(ee.sub(Ye).multiplyScalar(.85))}if(N.length&&s.updateMatrixWorld(!0),F.length&&u){let se=w(z,u.getWorldPosition(new P),C).clampLength(0,.12),te=F[0],_e=new Ve().copy(te.matrixWorld).invert(),Te=new P().applyMatrix4(_e),we=se.applyMatrix4(_e);K.uSway.value.copy(we.sub(Te)).multiplyScalar(1.4),K.uTime.value=x}for(let[se,te]of Object.entries(I)){let _e=h[se],Te=e.joints[se];!_e||!Te||(te.position.copy(y(_e)),te.quaternion.copy(d).multiply(Te.getWorldQuaternion(J)),te.scale.setScalar(e.S))}}return{body:s,sync:M,bones:h,head:u}}var Wp,WM,XM,qM,qp,Uu,$p=At(()=>{ci();Vp();Wp={hips:["pelvis","Hips"],spine:["spine_01","Spine"],chest:["spine_02","Spine1"],neck:["neck_01","Neck"],head:["head","Head"],shoulderL:["clavicle_l","LeftShoulder"],upperL:["upperarm_l","LeftArm"],foreL:["lowerarm_l","LeftForeArm"],handL:["hand_l","LeftHand"],shoulderR:["clavicle_r","RightShoulder"],upperR:["upperarm_r","RightArm"],foreR:["lowerarm_r","RightForeArm"],handR:["hand_r","RightHand"],thighL:["thigh_l","LeftUpLeg"],shinL:["calf_l","LeftLeg"],footL:["foot_l","LeftFoot"],thighR:["thigh_r","RightUpLeg"],shinR:["calf_r","RightLeg"],footR:["foot_r","RightFoot"]},WM={upperL:"foreL",foreL:"handL",upperR:"foreR",foreR:"handR",thighL:"shinL",shinL:"footL",thighR:"shinR",shinR:"footR"},XM={handL:"foreL",handR:"foreR",footL:"shinL",footR:"shinR"},qM={round:1,square:1,heart:1,long:1,diamond:1},qp={stern:{square:.7},noble:{long:.6,diamond:.2},rugged:{square:1},young:{round:.6,heart:.2},weathered:{diamond:.7,long:.2},sharp:{diamond:.5,heart:.4},gentle:{round:.6},fierce:{diamond:.6},regal:{long:.6,heart:.2},youthful:{heart:.7,round:.3},strong:{square:.6},sly:{heart:.6,diamond:.3}};Uu=i=>i.toLowerCase().replace(/^mixamorig\d*[:_]?/,"").replace(/^def[-_]/,"")});function lc(i,e,t,n=14){let s=[];for(let o=0;o<=10;o++){let a=o/10,c=Math.sin(a*Math.PI)*.12,l=Bt.lerp(e,t,a)*(1+c);s.push(new ge(l,-a*i))}for(let o=1;o<=4;o++){let a=o/4*Math.PI/2;s.unshift(new ge(Math.max(.001,e*Math.cos(a)),e*Math.sin(a))),s.push(new ge(Math.max(.001,t*Math.cos(a)),-i-t*Math.sin(a)))}return new Qi(s.reverse(),n)}function Uo(i,e=20){return new Qi(i.map(([t,n])=>new ge(t,n)),e)}function ZM(i,e,t){let n=document.createElement("canvas");n.width=n.height=128;let s=n.getContext("2d");s.fillStyle=i,s.fillRect(0,0,128,128);for(let o=0;o<30;o++){s.strokeStyle=o%2?e:t,s.globalAlpha=.12,s.lineWidth=1+Math.random()*2,s.beginPath();let a=Math.random()*128;s.moveTo(0,a),s.lineTo(128,a+(Math.random()-.5)*6),s.stroke()}for(let o=0;o<16;o++){s.strokeStyle=e,s.globalAlpha=.1,s.beginPath();let a=Math.random()*128;s.moveTo(a,0),s.lineTo(a+(Math.random()-.5)*8,128),s.stroke()}s.globalAlpha=.6,s.strokeStyle=e,s.setLineDash([3,3]),s.beginPath(),s.moveTo(0,6),s.lineTo(128,6),s.moveTo(0,122),s.lineTo(128,122),s.stroke();let r=new an(n);return r.colorSpace=at,r.wrapS=r.wrapT=rn,r}function No(i="male"){let e=i==="female";return{sex:i,name:"",height:.5,sliders:{build:e?.4:.65,weight:.35,shoulders:e?.4:.6,chest:.5,hips:e?.6:.4,legs:.55},face:0,jaw:null,nose:null,brow:null,hair:0,hairColor:e?4:1,facialHair:e?0:2,skin:e?2:4,eyes:e?2:0}}function JM(i){let e=i.sex==="female",t={...No(i.sex).sliders,...i.sliders||{}},n=(a,c,l)=>a+(c-a)*l,r={...tn.faces[i.sex][i.face??0][1]};for(let a of["jaw","nose","brow"])i[a]!=null&&(r[a]=i[a]);let o=tn.hair[i.sex];return{female:e,height:e?n(1.6,1.82,i.height??.5):n(1.74,1.98,i.height??.5),skin:tn.skins[i.skin??4],hair:tn.hairColors[i.hairColor??1],eyes:tn.eyes[i.eyes??0],hairStyle:o[(i.hair??0)%o.length][0],facialHair:e?"none":tn.facialHair[i.facialHair??0][0],face:r,shoulders:(e?.205:.25)*n(.9,1.14,t.shoulders),chestR:(e?.165:.2)*n(.92,1.1,t.chest)*n(.96,1.08,t.weight),bust:e?n(.85,1.15,t.chest):1,waistR:(e?.118:.15)*n(.88,1.32,t.weight),hipsR:(e?.17:.16)*n(.9,1.12,t.hips)*n(.97,1.1,t.weight),armR:(e?.05:.062)*n(.86,1.22,t.build)*n(.96,1.1,t.weight),legR:(e?.086:.09)*n(.9,1.15,t.build)*n(.96,1.1,t.weight),legScale:n(.93,1.07,t.legs),muscle:t.build,cloth:i.outfit==="warden"?["#2f7f86","#1a4a4f","#6fc0c4"]:["#b89a70","#6e5434","#dcc6a0"],tunic:i.outfit==="warden"}}function jM(i,e){let t=new Se(i);return t.multiplyScalar(e),`#${t.getHexString()}`}function hc(i,{shieldModel:e=null,bodies:t=null}={}){let n=i==="warden"?KM:i,s=JM(n);s.skinDark=jM(s.skin,.62);let r=s.height/1.86,o=new nt,a=new nt;a.scale.setScalar(r),o.add(a);let c=new Je({color:s.skin,roughness:.68,metalness:0,emissive:new Se(s.skin).multiplyScalar(.035)}),l=ZM(...s.cloth),h=new Je({map:l,roughness:.95,side:Rt}),u=new Je({color:"#5a3a22",roughness:.8}),d=new Je({color:s.hair,roughness:.7}),f=new Je({color:"#1a1210",roughness:.4}),m=new Je({color:"#f4efe6",roughness:.3}),y=new Je({color:s.eyes,roughness:.3}),g=new Je({color:"#d9a632",roughness:.35,metalness:.8}),p=[c,h,u,d,f,m,y,g],_=(H,fe,ne,ye=[0,0,0],me=[0,0,0],he=[1,1,1])=>{let de=new $e(H,fe);return de.position.set(...ye),de.rotation.set(...me),de.scale.set(...he),de.castShadow=!0,de.receiveShadow=!0,ne.add(de),de},b=(H,fe,ne,ye)=>{let me=new nt;return me.position.set(fe,ne,ye),H.add(me),me},v=H=>H,O=.44*s.legScale,I=.42*s.legScale,D=O+I+.12,U=b(a,0,D,0),E=s.female?[[.001,-.15],[.12,-.14],[s.hipsR,-.06],[s.hipsR*.99,-.01],[s.waistR*.9,.05],[.001,.06]]:[[.001,-.15],[.12,-.14],[s.hipsR,-.05],[s.hipsR*.97,-.01],[s.waistR*.9,.05],[.001,.06]];_(v(Uo(E),-.15,.1),c,U,[0,0,0],[0,0,0],[1.18,1,.82]);let w=[];for(let H of[1,-1]){let fe=b(U,H*s.hipsR*.6,-.06,0);_(v(lc(O,s.legR*1.15,s.legR*.76),-O,0),c,fe);let ne=b(fe,0,-O,0);_(v(lc(I,s.legR*.74,s.legR*.5),-I,0),c,ne);let ye=b(ne,0,-I-.01,0);_(new ot(s.legR*.64,s.legR*.7,.14,18),u,ne,[0,-I+.06,0]),_(new $n(s.legR*.55,.15,4,12),u,ye,[0,-.03,.06],[Math.PI/2,0,0],[1,1,.6]),w.push({thigh:fe,shin:ne,foot:ye,sx:H})}_(new Sn(s.hipsR*.98,.022,6,24),u,U,[0,.02,0],[Math.PI/2,0,0],[1.2,.86,1]),_(new je(.05,.05,.02),g,U,[0,.02,s.hipsR*.86]);let N=_(Uo([[.001,-.125],[s.hipsR*1,-.12],[s.hipsR*1.06,-.05],[s.hipsR*1.04,0]],20),h,U,[0,0,0],[0,0,0],[1.2,1,.86]);N.material=h;let F=new qt(s.female?.2:.22,s.female?.3:.36,1,4);F.translate(0,-(s.female?.15:.18),0);let z=b(U,0,0,s.hipsR*.9);_(F,h,z,[0,0,.01]);let K=b(U,0,0,-s.hipsR*.85);_(F,h,K,[0,0,-.01]);let j=b(U,0,.08,0),J=s.female?[[.001,-.1],[s.waistR*1.02,-.1],[s.waistR,0],[s.waistR*.98,.1],[s.chestR*.95,.26],[s.chestR,.36],[s.chestR*.95,.44],[s.shoulders*.62,.5],[.06,.56],[.001,.57]]:[[.001,-.1],[s.waistR*1.02,-.1],[s.waistR,0],[s.waistR*1.05,.12],[s.chestR*.96,.28],[s.chestR,.4],[s.shoulders*.7,.5],[.07,.57],[.001,.58]],ae=b(j,0,0,0);if(_(v(Uo(J,24),0,.58),c,ae,[0,0,0],[0,0,0],[s.female?1.12:1.22,1,.78]),s.female)_(new ze(.1,20,14),c,ae,[0,.35,.07],[0,0,0],[1.45,.8,.55+.25*s.bust]),_(new ze(.104,20,14,0,Math.PI*2,Math.PI*.22,Math.PI*.5),h,ae,[0,.352,.072],[0,0,0],[1.47,.86,.57+.25*s.bust]),_(Uo([[s.chestR*1,.3],[s.chestR*1.04,.33],[s.chestR*1.04,.39],[s.chestR*.99,.415]],24),h,ae,[0,0,0],[0,0,0],[1.13,1,.82]);else for(let H of[-1,1])_(new ze(.1,16,12),c,ae,[H*.08,.38,.095+s.muscle*.012],[0,H*.25,0],[1.2,.68,.3+s.muscle*.18]);if(s.tunic){_(Uo([[s.waistR*1.25,-.42],[s.hipsR*1.25,-.1],[s.waistR*1.12,.05],[s.chestR*1.05,.3],[s.chestR*1.06,.42],[s.shoulders*.75,.5],[.09,.57]],24),h,ae,[0,0,0],[0,0,0],[1.22,1,.82]),_(new Sn(s.waistR*1.1,.03,6,24),u,ae,[0,.03,0],[Math.PI/2,0,0],[1.22,.85,1]);let H=new qt(.62,1.05,1,6);H.translate(0,-.52,0);let fe=b(ae,0,.53,-.16);_(H,new Je({color:"#6b2a1e",roughness:.95,side:Rt}),fe,[0,0,0],[.12,0,0])}_(new ze(.1,18,12),c,ae,[0,.49,-.015],[0,0,0],[s.shoulders*9.2,s.female?.55:.75,.95]);let W=b(ae,0,.55,0);_(v(new ot(s.female?.05:.068,s.female?.058:.08,.12,12),-.06,.06),c,W,[0,.04,0]);let x=b(W,0,.1,.01),M=s.female?.112:.122;_(v(new ze(M,22,16),-M,M),c,x,[0,M*.95,0],[0,0,0],[.9,1.06,.98]);let C=s.face;_(v(new ze(M*.7,14,10),-.1,.1),c,x,[0,M*(.42-C.chin*.1),M*(.28+C.chin*.1)],[0,0,0],[(s.female?.85:.98)+C.jaw*.3,.75+C.chin*.15,.9]);for(let H of[-1,1])_(v(new ze(M*.32,10,8),-.05,.05),c,x,[H*M*.5,M*.92,M*.62],[0,0,0],[1,.7,.7]);let V=.8+C.nose*.5;_(v(new It(.017*V,.05*V,6),-.03,.03),c,x,[0,M*.88,M*.94],[Math.PI/2.3,0,0]),_(v(new ze(.014*V,8,6),-.02,.02),c,x,[0,M*.78,M*.98]);for(let H of[-1,1])_(v(new ze(.026,8,6),-.03,.03),c,x,[H*M*.9,M*.95,0],[0,0,0],[.5,1,.8]);let ce=.85+C.eye*.4;for(let H of[-1,1])_(new ze(.022*ce,10,8),m,x,[H*.043,M*1.08,M*.8],[0,0,0],[1.1,.8,.5]),_(new ze(.0135*ce,8,6),y,x,[H*.043,M*1.08,M*.85]),_(new ze(.006*ce,6,4),f,x,[H*.043,M*1.08,M*.86+.006]),_(new je(.052,(s.female?.01:.015)+C.brow*.006,.016),d,x,[H*.045,M*(1.28-C.brow*.06),M*.86],[0,0,H*(-.25+C.brow*.45)*(s.female?.5:1)]);_(new je(.045,.011,.01),s.female?new Je({color:"#b5524a"}):f,x,[0,M*.58,M*.92]);let G=[],Y=s.hairStyle,se=H=>new ze(M*1.07,22,12,0,Math.PI*2,0,Math.PI*H),te=(H,fe,ne,ye,me)=>{let he=b(x,H,fe,ne);for(let de=0;de<ye;de++){let ke=b(he,0,de===0?0:-me*1.9,0);_(new ze(me*(1-de*.07),10,8),d,ke,[0,-me*.9,0],[0,0,0],[1,1.25,1]),G.push(ke),he=ke}_(new Sn(me*.45,me*.18,6,10),g,he,[0,-me*2,0],[Math.PI/2,0,0])},_e=null;Y!=="shaved"?_e=_(se(Y==="bob"||Y==="long"?.62:.55),d,x,[0,M*1.05,-.01],[-.25,0,0],[.95,1.05,1.04]):_e=_(se(.5),new Je({color:s.hair,roughness:.9,transparent:!0,opacity:.35}),x,[0,M*1,0],[-.2,0,0],[.92,1.02,1]);let Te=()=>_(new ze(M*.98,14,8,0,Math.PI*2,Math.PI*.4,Math.PI*.3),d,x,[0,M*.95,-.02],[0,0,0],[1,1,1.02]);switch(Y){case"short":Te();break;case"crop":Te(),_(new ze(M*.55,10,8),d,x,[M*.25,M*1.75,M*.55],[.3,0,.5],[1.6,.5,.8]);break;case"shaved":break;case"tied":Te(),_(new ze(.035,8,6),d,x,[0,M*1.15,-M*1.02]),te(0,M*1.1,-M*1.05,3,.03);break;case"topknot":Te(),_(new ze(.05,10,8),d,x,[0,M*2.08,-M*.25],[0,0,0],[1,1.2,1]),_(new Sn(.028,.009,6,10),g,x,[0,M*1.98,-M*.22],[Math.PI/2,0,0]);break;case"long":_(new ze(M*.6,10,8),d,x,[M*.35,M*1.6,M*.55],[0,0,.6],[1.4,.45,.6]);for(let H of[-1,1])_(new $n(M*.32,M*(s.female?2.2:1.5),4,8),d,x,[H*M*.82,M*(s.female?.25:.5),-M*.2],[.1,0,H*.1]);_(new $n(M*.75,M*(s.female?2:1.3),4,10),d,x,[0,M*(s.female?.4:.6),-M*.55],[.12,0,0],[1.15,1,.55]);break;case"braid":_(new ze(M*.6,10,8),d,x,[M*.35,M*1.55,M*.6],[0,0,.6],[1.4,.45,.6]);for(let H of[-1,1])_(new $n(M*.3,M*1.2,4,8),d,x,[H*M*.82,M*.6,-M*.15],[0,0,H*.1]);te(0,M*1.1,-M*.95,6,.045);break;case"ponytail":_(new ze(.04,8,6),d,x,[0,M*1.75,-M*.85]),te(0,M*1.7,-M*1,5,.05);break;case"bob":_(new $n(M*.85,M*.5,4,14),d,x,[0,M*.85,-M*.12],[0,0,0],[1.12,1,.98]),_(new ze(M*.6,10,8),d,x,[-M*.3,M*1.6,M*.6],[0,0,-.5],[1.4,.45,.6]);break;case"twin":_(new ze(M*.6,10,8),d,x,[0,M*1.6,M*.62],[0,0,0],[1.6,.4,.6]),te(M*.75,M*.9,-M*.35,5,.036),te(-M*.75,M*.9,-M*.35,5,.036);break;case"bun":Te(),_(new ze(.065,12,10),d,x,[0,M*1.5,-M*1.05]),_(new Sn(.045,.01,6,14),g,x,[0,M*1.5,-M*.98]);break}let we=s.facialHair;if(we==="stubble"&&_(new ze(M*.74,14,10,0,Math.PI*2,Math.PI*.4,Math.PI*.6),new Je({color:s.hair,transparent:!0,opacity:.4,roughness:1}),x,[0,M*.5,M*.31],[.2,0,0],[1.08+C.jaw*.25,.92,1]),(we==="short"||we==="full")&&_(new ze(M*.7,14,10,0,Math.PI*2,Math.PI*.35,Math.PI*.65),d,x,[0,M*(we==="full"?.42:.52),M*.32],[.2,0,0],[1.08+C.jaw*.25,we==="full"?1.35:.95,1.02]),we==="full"||we==="moustache"||we==="goatee"||we==="short")for(let H of[-1,1])_(new $n(.012,.035,3,6),d,x,[H*.025,M*.66,M*.97],[0,0,H*(we==="moustache"?1.1:1.3)]);we==="goatee"&&_(new It(.03,.08,8),d,x,[0,M*.26,M*.72],[Math.PI+.3,0,0]),_e.castShadow=!0;let Ye=[];for(let H of[1,-1]){let fe=b(ae,H*s.shoulders,.48,-.01);_(new ze(s.armR*1.18,16,12),c,fe,[-H*.01,-.025,0],[0,0,0],[1,1.15,1]);let ne=b(fe,0,0,0);_(v(lc(.29,s.armR*1.12,s.armR*.86),-.3,0),c,ne);let ye=b(ne,0,-.29,0);_(v(lc(.27,s.armR*.84,s.armR*.62),-.28,0),c,ye),_(new ot(s.armR*.8,s.armR*.78,.07,18),u,ye,[0,-.23,0]);let me=b(ye,0,-.29,0);_(new ze(s.armR*.95,14,10),c,me,[0,-.035,.005],[0,0,0],[.62,1.05,1]),_(new $n(s.armR*.42,s.armR*.9,4,10),c,me,[0,-.085,.02],[.5,0,0],[.75,1,1.5]),_(new $n(s.armR*.24,s.armR*.6,4,8),c,me,[-H*s.armR*.45,-.05,s.armR*.55],[.6,0,H*.4]),Ye.push({shoulder:fe,upper:ne,fore:ye,hand:me,sx:H})}let[ee,ue]=Ye,[L,Re]=w,xe=QM();xe.visible=!1,ue.hand.add(xe),xe.position.set(0,-.05,.02);let Ie=new nt;if(Ie.visible=!1,ee.fore.add(Ie),e){let H=e.clone(!0);H.traverse(fe=>{fe.isMesh&&(fe.castShadow=!0,fe.frustumCulled=!1)}),H.quaternion.setFromEuler(new jt(Math.PI/2,Math.PI/2,0,"XYZ")),H.scale.setScalar(.72),H.position.set(.075,0,0),Ie.add(H),Ie.position.set(.02,-.17,0)}let be=new $e(new Rr(.22,.27,32),new Et({color:"#7ff0ff",transparent:!0,opacity:0,side:Rt,depthWrite:!1}));be.rotation.y=Math.PI/2,be.position.set(.14,-.17,0),ee.fore.add(be);let Me={phase:0,t:0,act:null,actT:0,actDur:1,dead:0,wasDead:!1,breathe:0,hasSword:!1,hasShield:!1,swayV:0,sway:0},Pe=H=>H*H*(3-2*H),R=(H,fe)=>{if(fe<=H[0][0])return H[0][1];for(let ne=1;ne<H.length;ne++)if(fe<=H[ne][0]){let ye=H[ne-1],me=H[ne];return ye[1]+(me[1]-ye[1])*Pe((fe-ye[0])/(me[0]-ye[0]))}return H[H.length-1][1]};function S(H,{duration:fe}={}){let ne={swing:.6,punch:.4,cleave:.5,bash:.35,roar:.6,hit:.35,charge:.4,give:.9,wave:1.4};Me.act=H,Me.actT=0,Me.actDur=fe??ne[H]??.5}function T(){for(let H of[U,j,ae,W,x,z,K])H.rotation.set(0,0,0);for(let H of Ye)H.shoulder.rotation.set(0,0,0),H.upper.rotation.set(0,0,0),H.fore.rotation.set(0,0,0),H.hand.rotation.set(0,0,0);for(let H of w)H.thigh.rotation.set(0,0,0),H.shin.rotation.set(0,0,0),H.foot.rotation.set(0,0,0);U.position.set(0,D,0),a.rotation.set(0,0,0),a.position.set(0,0,0)}function X(H,fe={}){T(),Me.t+=H;let ne=s.female?.13:.2;if(fe.dead){Me.dead=Math.min(1,Me.dead+H/.7);let he=Pe(Me.dead);a.rotation.x=-he*Math.PI/2*.98,a.position.y=he*.12,a.position.z=-he*.25,ee.upper.rotation.z=ne+he*.9,ue.upper.rotation.z=-ne-he*.9,L.thigh.rotation.x=-he*.15,Re.thigh.rotation.x=he*.1;return}Me.dead=0;let ye=fe.moving?Math.max(.35,fe.speed??1):0,me=(fe.combat||Me.hasSword)&&!s.tunic;if(ye>0){Me.phase+=H*(fe.dashing?22:10.5*ye);let he=Me.phase,de=Math.sin(he),ke=Math.cos(he),Xe=fe.blocking?.45:.75;L.thigh.rotation.x=-de*Xe,Re.thigh.rotation.x=de*Xe,L.shin.rotation.x=.15+Math.max(0,ke)*1.1*Xe,Re.shin.rotation.x=.15+Math.max(0,-ke)*1.1*Xe,L.foot.rotation.x=-L.thigh.rotation.x*.3,Re.foot.rotation.x=-Re.thigh.rotation.x*.3,U.position.y=D-.03+Math.abs(ke)*.06,U.rotation.y=de*.12,ae.rotation.y=-de*.2,j.rotation.x=.12*Xe,ee.upper.rotation.x=de*.7,ue.upper.rotation.x=-de*.7,ee.fore.rotation.x=-.6-Math.max(0,-de)*.5,ue.fore.rotation.x=-.6-Math.max(0,de)*.5,ee.upper.rotation.z=ne*.6,ue.upper.rotation.z=-ne*.6,z.rotation.x=-.25-Math.abs(de)*.25,K.rotation.x=.25+Math.abs(de)*.2,Me.hasSword&&(ue.upper.rotation.x=-.25-de*.35,ue.fore.rotation.x=-.9),s.female&&!fe.dashing&&(U.rotation.z=de*.09,U.rotation.y=de*.2,ae.rotation.y=-de*.24,ae.rotation.z=-de*.05,j.rotation.x=.06*Xe,x.rotation.z=de*.03,ee.upper.rotation.x=de*.5,Me.hasSword||(ue.upper.rotation.x=-de*.5),ee.upper.rotation.z=ne*.9,ue.upper.rotation.z=-ne*.9,ee.fore.rotation.x=-.45-Math.max(0,-de)*.35,Me.hasSword||(ue.fore.rotation.x=-.45-Math.max(0,de)*.35))}else{Me.breathe+=H*1.9;let he=Math.sin(Me.breathe);if(ae.scale.set(1,1,1+he*.012),ae.rotation.x=-he*.015,ee.upper.rotation.z=ne+he*.02,ue.upper.rotation.z=-ne-he*.02,ee.fore.rotation.x=-.28,ue.fore.rotation.x=-.28,ee.fore.rotation.z=-.08,ue.fore.rotation.z=.08,me)L.thigh.rotation.z=.08,Re.thigh.rotation.z=-.08,L.thigh.rotation.x=-.12,Re.thigh.rotation.x=.1,L.shin.rotation.x=.2,Re.shin.rotation.x=.15,U.position.y=D-.02,U.rotation.y=-.12,ae.rotation.y=.1,Me.hasSword&&(ue.upper.rotation.x=-.35,ue.upper.rotation.z=-.18,ue.fore.rotation.x=-1),Me.hasShield&&(ee.upper.rotation.x=-.3,ee.upper.rotation.z=.3,ee.fore.rotation.x=-1.2,ee.fore.rotation.y=-.4);else if(s.female){let de=Math.sin(Me.t*.7)*.5+.5;U.rotation.z=.02+de*.06,U.position.x=(de-.5)*.03,Re.thigh.rotation.z=-.03-de*.05,L.shin.rotation.x=.05+de*.12,L.thigh.rotation.x=-.03-de*.08,ae.rotation.z=-.01-de*.04,x.rotation.z=.02-de*.03,x.rotation.y=Math.sin(Me.t*.37)*.08}s.tunic&&(ee.upper.rotation.z=.12,ue.upper.rotation.z=-.12)}if(fe.blocking&&(ee.upper.rotation.set(-1.2,0,.55),ee.fore.rotation.set(-.9,-.6,0),j.rotation.x=.1),fe.stunned&&(j.rotation.x=.4,x.rotation.x=.35,ee.upper.rotation.x=.2,ue.upper.rotation.x=.2,U.position.y=D-.08,L.shin.rotation.x=.5,Re.shin.rotation.x=.5,L.thigh.rotation.x=-.4,Re.thigh.rotation.x=-.4),Me.act){Me.actT+=H;let he=Math.min(1,Me.actT/Me.actDur),de=Me.act;if(de==="swing"||de==="cleave"){let ke=de==="cleave";ue.upper.rotation.x=R([[0,-.4],[.35,ke?-1.5:-2.6],[.6,ke?-1.3:-.4],[1,-.4]],he),ue.upper.rotation.z=R([[0,-.2],[.35,ke?-1.3:-.6],[.6,ke?.6:.2],[1,-.2]],he),ue.fore.rotation.x=R([[0,-.9],[.35,-1.4],[.6,-.2],[1,-.9]],he),ae.rotation.y=R([[0,0],[.35,ke?-.7:-.45],[.6,ke?.7:.45],[1,0]],he),j.rotation.x=R([[0,.05],[.35,-.08],[.6,.25],[1,.05]],he),Re.thigh.rotation.x=R([[0,0],[.5,.35],[1,0]],he),L.thigh.rotation.x=R([[0,0],[.5,-.4],[1,0]],he),L.shin.rotation.x=R([[0,0],[.5,.35],[1,0]],he)}else if(de==="punch"){let ke=Math.floor(Me.t*7)%2?ee:ue;ue.upper.rotation.x=R([[0,-.3],[.3,-.2],[.55,-1.55],[1,-.3]],he),ue.fore.rotation.x=R([[0,-1.6],[.3,-2],[.55,-.1],[1,-1.4]],he),ee.upper.rotation.x=-.7,ee.fore.rotation.x=-1.8,ae.rotation.y=R([[0,.2],[.3,.4],[.55,-.45],[1,0]],he)}else de==="bash"?(ee.upper.rotation.set(R([[0,-.6],[.4,-1.5],[1,-.6]],he),0,.5),ee.fore.rotation.set(-.6,-.5,0),j.rotation.x=R([[0,0],[.4,.3],[1,0]],he),ae.rotation.y=R([[0,0],[.4,.5],[1,0]],he),a.position.z=R([[0,0],[.4,.25],[1,0]],he)):de==="roar"?(ee.upper.rotation.z=R([[0,.2],[.3,1.3],[.8,1.3],[1,.2]],he),ue.upper.rotation.z=-ee.upper.rotation.z,ee.fore.rotation.x=ue.fore.rotation.x=R([[0,-.2],[.3,-1.2],[1,-.2]],he),j.rotation.x=R([[0,0],[.3,-.25],[.8,-.25],[1,0]],he),x.rotation.x=R([[0,0],[.3,-.4],[.8,-.4],[1,0]],he)):de==="hit"?(j.rotation.x=R([[0,0],[.25,-.3],[1,0]],he),x.rotation.x=R([[0,0],[.25,-.3],[1,0]],he),a.position.z=R([[0,0],[.25,-.12],[1,0]],he)):de==="give"?(ue.upper.rotation.x=R([[0,0],[.4,-1.3],[.8,-1.3],[1,0]],he),ue.fore.rotation.x=R([[0,0],[.4,-.3],[1,0]],he)):de==="wave"?(ue.upper.rotation.z=R([[0,-.15],[.2,-2.4],[.85,-2.4],[1,-.15]],he),ue.fore.rotation.z=Math.sin(Me.actT*12)*.4*(he>.2&&he<.85?1:0)):de==="charge"&&(j.rotation.x=.45,ee.upper.rotation.x=-.9,ee.fore.rotation.x=-1);he>=1&&(Me.act=null)}if(G.length){let he=(ye>0?.6:.1)+ae.rotation.y*.3;Me.swayV+=((he-Me.sway)*30-Me.swayV*6)*H,Me.sway+=Me.swayV*H,G.forEach((de,ke)=>{de.rotation.x=Me.sway*(.25+ke*.05)+Math.sin(Me.t*3+ke)*.03,de.rotation.z=Math.sin(Me.phase*.5+ke*.4)*.05*(ye>0?1:.3)})}be.material.opacity=Math.max(fe.blocking?.85:0,be.material.opacity-H*2),Q&&Q.sync(H)}function k(H,fe=!0){H==="sword"&&(xe.visible=fe,Me.hasSword=fe),H==="shield"&&(Ie.visible=fe,Me.hasShield=fe)}function B(){be.material.opacity=1}let Q=null,re=t&&i!=="warden"?t[s.female?"female":"male"]:null;if(re){let H=(ne,ye)=>ne&&ye&&ye!=="none"?ne[ye]??null:null,fe=tn.faces[n.sex].map(ne=>ne[0].toLowerCase());Q=Yp(re,{root:o,rig:a,S:r,hipY:D,joints:{hips:U,spine:j,chest:ae,neck:W,head:x,shoulderL:ee.shoulder,upperL:ee.upper,foreL:ee.fore,handL:ee.hand,shoulderR:ue.shoulder,upperR:ue.upper,foreR:ue.fore,handR:ue.hand,thighL:L.thigh,shinL:L.shin,footL:L.foot,thighR:Re.thigh,shinR:Re.shin,footR:Re.foot},carried:[[xe,"handR"],[Ie,"foreL"],[be,"foreL"]]},{female:s.female,height:s.height,skin:s.skin,eyes:s.eyes,hair:s.hair,sliders:{...No(n.sex).sliders,...n.sliders||{}},faceValues:s.face,facePreset:fe[n.face??0],facePresets:fe,faceShapes:qp[fe[n.face??0]]},{hair:H(t.hair,`${n.sex}_${s.hairStyle}`)??H(t.hair,s.hairStyle)??(s.hairStyle==="shaved"?null:H(t.hair,s.female?"long_wavy":"short_swept")),beard:s.female?null:H(t.beard,s.facialHair)}),Q&&X(0,{})}return{root:o,rig:a,update:X,play:S,equip:k,flashRune:B,height:s.height,head:Q?.head??x,mats:p,skinned:!!Q,get acting(){return Me.act}}}function QM(){let i=new nt,e=new Je({color:"#d7dde2",roughness:.25,metalness:.9}),t=new Je({color:"#f4f8fb",roughness:.15,metalness:1}),n=new Je({color:"#d9a632",roughness:.35,metalness:.85}),s=new Je({color:"#4a2c18",roughness:.85}),r=new Je({color:"#36c4c9",roughness:.2,emissive:"#0f5a5e",emissiveIntensity:.6}),o=(h,u,d,f=[0,0,0],m=[1,1,1])=>{let y=new $e(h,u);return y.position.set(...d),y.rotation.set(...f),y.scale.set(...m),y.castShadow=!0,i.add(y),y},a=new oi;a.moveTo(-.032,0),a.lineTo(.032,0),a.lineTo(.026,.72),a.lineTo(0,.82),a.lineTo(-.026,.72),a.closePath();let c=new qa(a,{depth:.012,bevelEnabled:!0,bevelThickness:.006,bevelSize:.006,bevelSegments:1});c.translate(0,0,-.006),o(c,e,[0,0,.12],[Math.PI/2,0,0]),o(new je(.008,.6,.02),t,[0,0,.48],[Math.PI/2,0,0]),o(new je(.22,.035,.04),n,[0,0,.11]);for(let h of[-1,1])o(new ze(.025,8,6),n,[h*.115,0,.11]);o(new ot(.02,.022,.18,8),s,[0,0,.01],[Math.PI/2,0,0]),o(new ze(.032,10,8),n,[0,0,-.095]),o(new ze(.018,8,6),r,[0,0,-.12]),i.rotation.x=0;let l=new nt;return l.add(i),i.rotation.x=Math.PI/2-.15,l}var tn,KM,Zp=At(()=>{ci();$p();tn={skins:["#f6d3b8","#efc29f","#e8b190","#dca07a","#c98a62","#b97a52","#a56842","#8e5634","#7a4628","#64381f","#4e2c18","#3c2214"],eyes:["#3a5a7a","#4f8fc0","#3c7a5a","#6a9a4a","#8a6a3a","#5a3a22","#2a1a10","#7a7f88","#a08a3a","#6a4a8a"],hairColors:["#1a1210","#3b2416","#5a3820","#7a4a26","#a8401e","#c46a2a","#d9a65a","#e8d098","#9a9a96","#e8e8e2","#4a2a3a","#2a3a4a"],hair:{male:[["short","Short"],["crop","Swept crop"],["shaved","Shaved"],["tied","Tied back"],["long","Long and loose"],["topknot","Warrior topknot"]],female:[["braid","Long braid"],["ponytail","High ponytail"],["bob","Short bob"],["long","Long and loose"],["twin","Twin braids"],["bun","Bun"]]},facialHair:[["none","None"],["stubble","Stubble"],["short","Short beard"],["full","Full beard"],["moustache","Moustache"],["goatee","Goatee"]],faces:{male:[["Stern",{jaw:.7,chin:.6,nose:.5,brow:.7,eye:.4}],["Noble",{jaw:.5,chin:.7,nose:.6,brow:.4,eye:.5}],["Rugged",{jaw:.95,chin:.5,nose:.75,brow:.85,eye:.35}],["Young",{jaw:.35,chin:.4,nose:.35,brow:.3,eye:.65}],["Weathered",{jaw:.6,chin:.45,nose:.85,brow:.6,eye:.4}],["Sharp",{jaw:.45,chin:.85,nose:.55,brow:.55,eye:.5}]],female:[["Gentle",{jaw:.25,chin:.4,nose:.3,brow:.3,eye:.7}],["Fierce",{jaw:.4,chin:.6,nose:.4,brow:.75,eye:.55}],["Regal",{jaw:.35,chin:.7,nose:.45,brow:.5,eye:.6}],["Youthful",{jaw:.15,chin:.3,nose:.25,brow:.25,eye:.85}],["Strong",{jaw:.6,chin:.55,nose:.5,brow:.6,eye:.5}],["Sly",{jaw:.3,chin:.8,nose:.4,brow:.65,eye:.6}]]},sliders:[["height","Height"],["build","Muscle"],["weight","Weight"],["shoulders","Shoulders"],["chest","Chest"],["hips","Hips"],["legs","Leg length"]]};KM={sex:"male",height:.7,sliders:{build:.6,weight:.7,shoulders:.7,chest:.6,hips:.4,legs:.5},face:4,hair:0,hairColor:8,facialHair:3,skin:5,eyes:5,outfit:"warden"}});function hi(i,e,t,n,s){let r=i.attributes.position,o=new Float32Array(r.count*3),a=new Se(e),c=new Se(t),l=new Se;for(let h=0;h<r.count;h++){let u=Bt.clamp((r.getY(h)-n)/(s-n),0,1);l.copy(c).lerp(a,u);let d=1+(Math.random()-.5)*.08;o.set([l.r*d,l.g*d,l.b*d],h*3)}return i.setAttribute("color",new gt(o,3)),i}function Ds(i,e=.05){let t=i.attributes.position,n=new P;for(let s=0;s<t.count;s++){n.fromBufferAttribute(t,s);let r=Math.sin(n.x*23+n.y*7)*Math.sin(n.z*19+n.y*11);n.multiplyScalar(1+r*e),t.setXYZ(s,n.x,n.y,n.z)}return i.computeVertexNormals(),i}function Nu(){if(hs)return hs;let i=document.createElement("canvas");i.width=i.height=256;let e=i.getContext("2d");e.fillStyle="#d8d8d8",e.fillRect(0,0,256,256);for(let t=0;t<2600;t++){let n=Math.random()*256,s=Math.random()*256,r=6+Math.random()*12,o=150+Math.random()*105;e.strokeStyle=`rgb(${o},${o},${o})`,e.globalAlpha=.5,e.lineWidth=1+Math.random()*1.5,e.beginPath(),e.moveTo(n,s),e.lineTo(n+(Math.random()-.5)*3,s+r),e.stroke()}return hs=new an(i),hs.colorSpace=at,hs.wrapS=hs.wrapT=rn,hs.repeat.set(3,2),hs}function Oo(i,e,t,n=12){let s=[];for(let o=0;o<=8;o++){let a=o/8;s.push(new ge(Bt.lerp(e,t,a)*(1+Math.sin(a*Math.PI)*.15),-a*i))}for(let o=1;o<=3;o++){let a=o/3*Math.PI/2;s.unshift(new ge(Math.max(.001,e*Math.cos(a)),e*Math.sin(a))),s.push(new ge(Math.max(.001,t*Math.cos(a)),-i-t*Math.sin(a)))}let r=new Qi(s.reverse(),n);return r.translate(0,i/2,0),r}function Ou(i=0){let e=new nt,t=new nt;e.add(t);let n=["#6d6256","#7a6a58","#5e5a54"][i%3],s="#3a322b",r=new Je({vertexColors:!0,roughness:.95,map:Nu()}),o=new Je({color:"#b9ab94",roughness:1,map:Nu()}),a=new Je({vertexColors:!0,roughness:1,map:Nu()}),c=new Je({color:"#4a3020",roughness:.8,flatShading:!0}),l=new Et({color:"#ffc23a"}),h=new Je({color:"#1a1410",roughness:.4}),u=[r,o,a,c],d=(E,w,N,F=[0,0,0],z=[0,0,0],K=[1,1,1])=>{let j=new $e(E,w);return j.position.set(...F),j.rotation.set(...z),j.scale.set(...K),j.castShadow=!0,j.receiveShadow=!0,N.add(j),j},f=(E,w,N,F)=>{let z=new nt;return z.position.set(w,N,F),E.add(z),z},m=f(t,0,.72,0);d(hi(Ds(new ze(.36,24,16)),n,s,-.3,.3),r,m,[0,.02,.3],[0,0,0],[.82,.95,1.05]),d(hi(Ds(new ze(.3,22,14)),n,s,-.3,.3),r,m,[0,.03,-.28],[0,0,0],[.75,.8,1.2]),d(new ze(.22,18,12),o,m,[0,-.17,.32],[0,0,0],[.9,.7,1.1]),d(hi(Ds(new ze(.3,22,14),.12),"#8a7a66",s,-.3,.3),r,m,[0,.12,.55],[.4,0,0],[1,1,.8]);let y=hi(Ds(new ze(.12,12,8),.2),"#9bbf4a","#3f6a24",-.1,.12);for(let E=0;E<7;E++){let w=.55-E*.16,N=.33-Math.abs(E-2)*.025;d(y,a,m,[0,N,w],[0,E,0],[1.1-E*.07,.6,1.2]),E%2===0&&d(new It(.03,.16,6),c,m,[.04*(E%4?1:-1),N+.1,w],[-.5,0,E%4?-.3:.3])}let g=f(m,0,.15,.62),p=f(g,0,.08,.12);d(hi(Ds(new ze(.17,20,14)),n,s,-.15,.15),r,p,[0,0,0],[0,0,0],[.95,.9,1.05]);let _=f(p,0,-.04,.14);d(hi(Oo(.2,.095,.05,16),"#7a6a58","#4a3e34",-.12,.12),r,_,[0,0,.09],[Math.PI/2,0,0],[1,1,.82]),d(new ze(.035,8,6),h,_,[0,.02,.21]);let b=f(_,0,-.05,-.02);d(Oo(.17,.065,.04,12),o,b,[0,0,.1],[Math.PI/2,0,0],[1,1,.6]);for(let E of[-1,1])d(new It(.07,.18,10),r,p,[E*.09,.15,-.02],[-.25,0,E*-.25]),d(new ze(.025,12,8),l,p,[E*.075,.04,.13],[0,0,0],[1,.7,.6]),d(new It(.012,.05,4),new Je({color:"#f0e8d8"}),b,[E*.035,.03,.17],[0,0,0]);let v=[];for(let[E,w,N]of[[1,.42,!0],[-1,.42,!0],[1,-.38,!1],[-1,-.38,!1]]){let F=f(m,E*.17,-.08,w);d(hi(Oo(.34,.085,.05),n,s,-.19,.19),r,F,[0,-.19,N?0:-.04],[N?0:.25,0,0]),N||d(hi(Ds(new ze(.15,16,12),.04),n,s,-.15,.15),r,F,[0,-.04,-.02],[0,0,0],[.7,1.05,1.15]);let z=f(F,0,-.37,N?0:-.09);d(hi(Oo(.27,.045,.034,10),s,"#2a241f",-.15,.15),r,z,[0,-.15,0],[N?0:-.25,0,0]),d(new ze(.05,12,8),r,z,[0,-.31,.03],[0,0,0],[1,.6,1.4]),v.push({upper:F,lower:z,front:N,sx:E})}let O=f(m,0,.12,-.62);d(hi(Ds(Oo(.5,.085,.035,14).rotateX(Math.PI),.12),n,"#2a241f",-.27,.27),r,O,[0,-.25,0],[Math.PI,0,0]),e.scale.setScalar(1.05);let I={gait:0,t:0,flash:0,dead:0,breathe:Math.random()*6},D=E=>E*E*(3-2*E);function U(E,w){I.t+=E,t.position.set(0,0,0),t.rotation.set(0,0,0),m.rotation.set(0,0,0),m.position.y=.72,g.rotation.set(0,0,0),p.rotation.set(0,0,0),b.rotation.set(0,0,0),O.rotation.set(.6,0,0);for(let F of v)F.upper.rotation.set(0,0,0),F.lower.rotation.set(0,0,0);if(w.dead){I.dead=Math.min(1,I.dead+E/.5);let F=D(I.dead);t.rotation.z=F*Math.PI/2,t.position.y=F*.2,t.position.x=-F*.25;for(let z of v)z.upper.rotation.x=(z.front?-.4:.4)*F;O.rotation.x=1.2;return}if(I.dead=0,w.moving){I.gait+=E*(w.fast?13:6);let F=I.gait,z=w.fast?.75:.4;v.forEach((K,j)=>{let J=w.fast?(K.front?0:Math.PI*.9)+(K.sx>0?.25:0):j===0||j===3?0:Math.PI,ae=Math.sin(F+J);K.upper.rotation.x=-ae*z,K.lower.rotation.x=(K.front?1:-1)*Math.max(0,Math.cos(F+J))*z*.9}),m.position.y=.72+Math.abs(Math.sin(F))*(w.fast?.09:.03),m.rotation.x=w.fast?Math.sin(F)*.08:0,g.rotation.x=w.fast?.25:.1,O.rotation.x=w.fast?1.1:.7,O.rotation.y=Math.sin(F*.5)*.25}else I.breathe+=E*2.2,m.scale.y=1+Math.sin(I.breathe)*.015,O.rotation.y=Math.sin(I.t*1.3)*.2,p.rotation.y=Math.sin(I.t*.4)*.3;if(w.combat&&!w.moving){g.rotation.x=.35,b.rotation.x=.25+Math.sin(I.t*20)*.04,O.rotation.x=1.3;for(let F of v)F.front||(F.upper.rotation.x=.2,F.lower.rotation.x=-.25);m.position.y=.66}let N=w.cast;if(N){let F=N.progress;if(N.abilityId==="wolf_bite")N.phase==="windup"?(g.rotation.x=-.2*F,p.rotation.x=-.25*F,b.rotation.x=.6*F,m.position.z=-.1*F):(g.rotation.x=.45,p.rotation.x=.1,b.rotation.x=.05,m.position.z=.2);else if(N.abilityId==="wolf_lunge")if(N.phase==="windup"){m.position.y=.72-.28*D(F),m.rotation.x=.15*F,g.rotation.x=.4*F,b.rotation.x=.4*F;for(let z of v)z.upper.rotation.x=(z.front?-.5:.7)*F,z.lower.rotation.x=(z.front?.9:-1.2)*F;t.position.x=Math.sin(I.t*60)*.015*F}else m.rotation.x=-.3,b.rotation.x=.7}if(w.stunned&&(m.rotation.z=Math.sin(I.t*8)*.1,p.rotation.z=.4),I.flash>0){I.flash-=E;let F=Math.max(0,I.flash/.08);for(let z of u)z.emissive?.setRGB(F*.5,F*.45,F*.4)}}for(let E of u)E.emissive=new Se(0,0,0);return{root:e,update:U,flash:()=>{I.flash=.08},height:1.4}}var hs,Kp=At(()=>{ci();hs=null});function Us(i,e,t=1){let n=document.createElement("canvas");n.width=n.height=i,e(n.getContext("2d"),i);let s=new an(n);return s.colorSpace=at,s.anisotropy=8,s.wrapS=s.wrapT=rn,s.repeat.set(t,t),s}function eb(i,e){let t=ei(5);i.clearRect(0,0,e,e);for(let n=0;n<60;n++){let s=e/2+(t()-.5)*e*.35,r=t()*e,o=e*(.12+t()*.1),a=i.createRadialGradient(s,r,0,s,r,o);a.addColorStop(0,"rgba(160,126,84,0.75)"),a.addColorStop(.7,"rgba(150,118,78,0.4)"),a.addColorStop(1,"rgba(150,118,78,0)"),i.fillStyle=a,i.beginPath(),i.arc(s,r,o,0,Math.PI*2),i.fill()}i.globalCompositeOperation="source-atop";for(let n=0;n<1400;n++)i.fillStyle=t()<.5?"rgba(96,74,48,0.35)":"rgba(205,178,130,0.35)",i.beginPath(),i.ellipse(t()*e,t()*e,1.5+t()*4,1+t()*2.5,t()*3,0,Math.PI*2),i.fill();i.strokeStyle="rgba(90,66,40,0.3)",i.lineWidth=5;for(let n of[-.12,.12])i.beginPath(),i.moveTo(e*(.5+n),0),i.lineTo(e*(.5+n),e),i.stroke()}function tb(i,e){i.fillStyle="#e9dcc0",i.fillRect(0,0,e,e);let t=ei(9);for(let s=0;s<300;s++)i.fillStyle=t()<.5?"rgba(200,180,140,0.25)":"rgba(255,250,235,0.3)",i.beginPath(),i.arc(t()*e,t()*e,4+t()*14,0,Math.PI*2),i.fill();let n=i.createLinearGradient(0,e*.7,0,e);n.addColorStop(0,"rgba(120,100,70,0)"),n.addColorStop(1,"rgba(120,100,70,0.45)"),i.fillStyle=n,i.fillRect(0,0,e,e)}function nb(i,e){i.fillStyle="#c49a4e",i.fillRect(0,0,e,e);let t=ei(3);for(let n=0;n<2600;n++){let s=t()*e,r=t()*e;i.strokeStyle=t()<.5?"rgba(120,82,36,0.45)":"rgba(240,206,130,0.45)",i.lineWidth=1+t()*2,i.beginPath(),i.moveTo(s,r),i.lineTo(s+(t()-.5)*3,r+8+t()*14),i.stroke()}for(let n=0;n<e;n+=e/6)i.fillStyle="rgba(90,60,24,0.35)",i.fillRect(0,n,e,4)}function ib(i,e){i.fillStyle="#5a2a1a",i.fillRect(0,0,e,e);let t=ei(4),n=10,s=8;for(let r=0;r<n;r++)for(let o=0;o<s;o++){let a=e/s,c=e/n,l=r%2*a/2,h=.85+t()*.3;i.fillStyle=`rgb(${168*h},${82*h},${52*h})`,i.beginPath(),i.roundRect(o*a+l+1,r*c+1,a-2,c-2,4),i.fill(),i.fillStyle="rgba(255,255,255,0.12)",i.fillRect(o*a+l+2,r*c+2,a-4,3)}}function sb(i,e){let t=ei(8);for(let n=0;n<8;n++){let s=110+t()*40;i.fillStyle=`rgb(${s},${s*.72},${s*.45})`,i.fillRect(0,n*e/8,e,e/8-2),i.fillStyle="rgba(40,24,12,0.8)",i.fillRect(0,(n+1)*e/8-2,e,2)}for(let n=0;n<300;n++){i.strokeStyle="rgba(60,36,20,0.25)",i.beginPath();let s=t()*e;i.moveTo(t()*e,s),i.lineTo(t()*e,s+(t()-.5)*3),i.stroke()}}function Jp(i,e,t){let n=ei(21),s="#a9cfe0";i.background=new Se(s),i.fog=new As("#b8d2d6",40,110);let r=new is("#d6ecff","#6b5030",1.35);i.add(r);let o=new Jn("#ffe2b0",2.7);o.castShadow=!0,o.shadow.mapSize.set(2048,2048),Object.assign(o.shadow.camera,{left:-24,right:24,top:24,bottom:-24,near:1,far:80}),o.shadow.bias=-5e-4,o.shadow.normalBias=.02,i.add(o),i.add(o.target);let a=(T,X,k,B,Q,{rx:re=0,ry:H=0,rz:fe=0,s:ne=null,shadow:ye=!0,recv:me=!0}={})=>{let he=new $e(T,X);return he.position.set(k,B,Q),he.rotation.set(re,H,fe),ne&&(Array.isArray(ne)?he.scale.set(...ne):he.scale.setScalar(ne)),he.castShadow=ye,he.receiveShadow=me,i.add(he),he},c=new an(Lp());c.colorSpace=at,c.anisotropy=8,c.wrapS=c.wrapT=rn,c.repeat.set(60,60);let l=a(new qt(260,260),new lt({map:c}),0,0,-10,{rx:-Math.PI/2,shadow:!1}),h=Us(512,eb),u=new lt({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1});for(let T=30;T>-40;T-=7){let X=Math.sin(T*.15)*1.2;a(new qt(7.5,9),u,X,.012,T,{rx:-Math.PI/2,rz:Math.sin(T)*.08,shadow:!1}).renderOrder=1}for(let[T,X,k]of[[0,17,18],[-2,22,12],[26,-34,20],[-1,-30,12]]){let B=a(new ri(k/2,32),u,T,.011,X,{rx:-Math.PI/2,shadow:!1});B.renderOrder=1}let d=e.river,f=new mn({vertexShader:rb,fragmentShader:ob,uniforms:{time:{value:0}}});a(new qt(240,d.halfWidth*2+.6,120,4),f,0,.025,d.y,{rx:-Math.PI/2,shadow:!1});let m=new lt({vertexColors:!0,flatShading:!0}),y=[];for(let T=-110;T<110;T+=1.6)for(let X of[-1,1]){let k=en(new Zn(.5+n()*.5,0),"#b8b09a","#5f5a4e",-.6,.6,.18,n);k.scale(1.2,.45,.9),k.rotateY(n()*6),k.translate(T+n()*.8,.02,d.y+X*(d.halfWidth+.15+n()*.5)),Math.abs(T)>d.bridgeHalfWidth+1.2&&y.push(k)}a(li(y),m,0,0,0,{shadow:!1});let g=[];for(let T=0;T<260;T++){let X=(n()-.5)*180;if(Math.abs(X)<4)continue;let k=d.y+(n()<.5?-1:1)*(d.halfWidth+.6+n()*1.2),B=en(new It(.04,.9+n()*.6,3),"#d0c070","#557a30",-.7,.7,.2,n);B.translate(X,.5,k),B.rotateZ(0),g.push(B)}a(li(g),new lt({vertexColors:!0}),0,0,0,{shadow:!1});let p=Us(256,sb),_=new lt({map:p}),b=new lt({color:"#5a3c22"}),v=d.bridgeHalfWidth*2+.6,O=d.halfWidth*2+3,I=new nt;I.position.set(0,0,d.y),i.add(I);let D=new $e(new je(v,.22,O),_);D.position.y=.2,D.castShadow=D.receiveShadow=!0,I.add(D);for(let T of[-1,1]){for(let k=-1;k<=1;k++){let B=new $e(new ot(.12,.14,1.3,6),b);B.position.set(T*(v/2-.1),.6,k*(O/2-.3)),B.castShadow=!0,I.add(B)}let X=new $e(new je(.12,.12,O),b);X.position.set(T*(v/2-.1),1.1,0),X.castShadow=!0,I.add(X);for(let k=-2;k<=2;k++){let B=new $e(new ot(.16,.16,1.2,6),b);B.position.set(T*(v/2-.3),-.4,k*1.1),I.add(B)}}let U=new lt({map:Us(256,tb)}),E=new lt({color:"#4e3420"}),w=new lt({vertexColors:!0,flatShading:!0}),N=new lt({map:Us(256,nb),side:Rt}),F=new lt({map:Us(256,ib,2),side:Rt}),z=new Et({color:"#ffd27a"}),K=new lt({color:"#6a4426"}),j=[];for(let T of t.houses){let X=new nt;X.position.set(T.x,0,T.y),X.rotation.y=T.rot,i.add(X);let k=new Map,B=me=>(k.has(me)||k.set(me,me.clone()),k.get(me));j.push({h:T,g:X,own:k,fade:1});let Q=(me,he,de,ke,Xe,xt=0,q=0,Le=0)=>{let le=B(he),pe=new $e(me,le);return pe.position.set(de,ke,Xe),pe.rotation.set(q,xt,Le),pe.castShadow=!0,pe.receiveShadow=!0,X.add(pe),pe};Q(en(new je(T.w+.3,.6,T.d+.3),"#a8a090","#6a6458",-.3,.3,.1,n),w,0,.3,0),Q(new je(T.w,T.h,T.d),U,0,.6+T.h/2,0);for(let me of[-1,1])for(let he of[-1,1])Q(new je(.22,T.h,.22),E,me*(T.w/2),.6+T.h/2,he*(T.d/2));for(let me of[-1,1]){Q(new je(T.w+.1,.2,.22),E,0,.6+T.h*.5,me*(T.d/2+.01)),Q(new je(T.w+.1,.22,.24),E,0,.6+T.h,me*(T.d/2+.01));for(let he of[-1,1])Q(new je(.16,T.h*.55,.2),E,he*T.w*.28,.6+T.h*.75,me*(T.d/2+.02),0,0,he*.6)}Q(new je(1.1,1.9,.12),K,-T.w*.15,.6+.95,T.d/2+.06);for(let me of[.25,-.38])Q(new je(.8,.7,.08),z,me*T.w,.6+T.h*.72,T.d/2+.05),Q(new je(.95,.12,.2),E,me*T.w,.6+T.h*.72-.42,T.d/2+.1);let re=T.d*.55,H=Math.hypot(T.d/2+.6,re),fe=Math.atan2(re,T.d/2+.6),ne=T.roof==="thatch"?N:F;for(let me of[-1,1])Q(new je(T.w+1,.28,H),ne,0,.6+T.h+re/2,me*(T.d/4+.3),0,me*fe);Q(new ot(.22,.22,T.w+1.1,8),T.roof==="thatch"?E:F,0,.6+T.h+re+.05,0,0,0,Math.PI/2);let ye=new oi;ye.moveTo(-T.d/2,0),ye.lineTo(T.d/2,0),ye.lineTo(0,re),ye.closePath();for(let me of[-1,1])Q(new Cr(ye),U,me*(T.w/2+.01),.6+T.h,0,me*Math.PI/2);Q(en(new je(.7,2.2,.7),"#b0a896","#6e685c",-1,1,.1,n),w,T.w*.3,.6+T.h+re*.6,-T.d*.15)}let J=[],ae=[],W=null,x=null;for(let T of t.props){let X=new nt;X.position.set(T.x,0,T.y),X.rotation.y=T.rot??0,i.add(X);let k=(B,Q,re,H,fe,ne=0,ye=0,me=0)=>{let he=new $e(B,Q);return he.position.set(re,H,fe),he.rotation.set(ne,ye,me),he.castShadow=!0,he.receiveShadow=!0,X.add(he),he};switch(T.type){case"well":k(en(new ot(.95,1.05,.9,12,1,!0),"#b8b09a","#6a6458",-.45,.45,.15,n),new lt({vertexColors:!0,flatShading:!0,side:Rt}),0,.45,0),k(new ri(.85,16),new Et({color:"#1d4a55"}),0,.6,0,-Math.PI/2);for(let B of[-1,1])k(new je(.15,2,.15),b,B*.9,1.4,0);k(new It(1.4,.9,4),F,0,2.7,0,0,Math.PI/4),k(new ot(.06,.06,1.8),b,0,2,0,0,0,Math.PI/2),k(new ot(.18,.15,.3,8),_,.2,1.3,0);break;case"stall":{k(new je(2.6,.9,1.1),_,0,.45,0);for(let Q of[-1,1])for(let re of[-1,1])k(new je(.1,2.2,.1),b,Q*1.25,1.1,re*.5);let B=new lt({map:Us(64,(Q,re)=>{for(let H=0;H<8;H++)Q.fillStyle=H%2?"#e8d8b0":"#2f7f86",Q.fillRect(H*re/8,0,re/8,re)}),side:Rt});k(new je(2.9,.06,1.5),B,0,2.25,.15,.25);for(let Q=0;Q<5;Q++)k(new ze(.13,8,6),new lt({color:["#c43a2a","#e0a030","#7aa040"][Q%3]}),-.9+Q*.45,1,.1);break}case"cart":k(new je(1.6,.5,2.4),_,0,.85,0);for(let B of[-1,1])k(new ot(.55,.55,.12,12),b,B*.9,.55,.3,0,0,Math.PI/2);k(new je(.1,.1,2),b,.3,.6,2,.3),k(new ze(.5,8,6),new lt({color:"#d9b860",flatShading:!0}),0,1.25,-.3,0,0,0).scale.set(1.3,.6,1.8);break;case"hay":k(en(new ot(T.r,T.r,1.1,14),"#e8c870","#a07a30",-.55,.55,.1,n),new lt({vertexColors:!0}),0,.55,0,0,0,Math.PI/2);break;case"barrels":for(let[B,Q]of[[0,0],[.7,.3],[.2,.75]])k(new ot(.38,.38,.95,12),_,B,.48,Q),k(new Sn(.385,.03,4,16),b,B,.75,Q,Math.PI/2),k(new Sn(.385,.03,4,16),b,B,.2,Q,Math.PI/2);break;case"crates":k(new je(.9,.9,.9),_,0,.45,0),k(new je(.7,.7,.7),_,.85,.35,.2,0,.4),k(new je(.6,.6,.6),_,.1,1.2,.05,0,.3);break;case"campfire":{for(let B=0;B<7;B++){let Q=B/7*Math.PI*2;k(new Zn(.17,0),new lt({color:"#77706a",flatShading:!0}),Math.cos(Q)*.5,.1,Math.sin(Q)*.5)}for(let B=0;B<3;B++)k(new ot(.06,.06,.8),b,0,.12,0,Math.PI/2,B,0);x=k(new It(.28,.75,6),new Et({color:"#ffb347"}),0,.42,0),x.castShadow=!1,W=new Kn("#ffb050",3,8,2),W.position.set(0,.9,0),X.add(W);break}case"banner":{k(new ot(.06,.07,3.6),b,0,1.8,0),k(new ze(.1,8,6),new lt({color:"#d9a632"}),0,3.65,0);let B=new qt(.75,1.4,4,6);B.translate(.42,-.7,0);let Q=k(B,new lt({map:Us(128,(re,H)=>{re.fillStyle="#2f7f86",re.fillRect(0,0,H,H),re.fillStyle="#d9a632",re.fillRect(0,0,H,H*.08),re.beginPath(),re.moveTo(H*.5,H*.25),re.lineTo(H*.72,H*.5),re.lineTo(H*.5,H*.8),re.lineTo(H*.28,H*.5),re.closePath(),re.fill(),re.fillStyle="#2f7f86",re.beginPath(),re.arc(H*.5,H*.52,H*.09,0,Math.PI*2),re.fill()}),side:Rt}),0,3.4,0);ae.push({mesh:Q,base:B.attributes.position.array.slice()});break}case"signpost":k(new ot(.07,.08,2.2),b,0,1.1,0),k(new je(1.3,.3,.06),_,.45,1.85,0,0,0,.08),k(new je(1.1,.28,.06),_,-.4,1.45,0,0,.4,-.06);break;case"denrocks":for(let B=0;B<7;B++){let Q=B/7*Math.PI*1.5+2.2,re=2.2+n()*.8,H=k(en(new Zn(.8+n()*.9,0),"#b8b0a0","#56524a",-1,1,.18,n),w,Math.cos(Q)*re,.3,Math.sin(Q)*re,n(),n(),n());H.scale.y=.7}for(let B=0;B<6;B++)k(new ot(.03,.03,.45),new lt({color:"#efe6d2"}),(n()-.5)*2.4,.05,(n()-.5)*2.4,Math.PI/2,n()*3,0);break}T.type==="well"||T.type}let M=new lt({color:"#e8e4dc",transparent:!0,opacity:.5,depthWrite:!1});for(let T of t.houses){let X=new P(T.w*.3,.6+T.h+T.d*.55*.6+1.1,-T.d*.15).applyAxisAngle(new P(0,1,0),T.rot).add(new P(T.x,0,T.y));for(let k=0;k<4;k++){let B=new $e(new ai(.35,1),M.clone());i.add(B),J.push({m:B,base:X,off:k/4})}}let C=[];for(let T of t.fences){let X=Math.hypot(T.x2-T.x1,T.y2-T.y1),k=Math.atan2(T.y2-T.y1,T.x2-T.x1),B=Math.ceil(X/1.6);for(let Q=0;Q<=B;Q++){let re=Q/B,H=new je(.14,1.1,.14);H.translate(T.x1+(T.x2-T.x1)*re,.55,T.y1+(T.y2-T.y1)*re),C.push(H)}for(let Q of[.45,.85]){let re=new je(X,.1,.07);re.rotateY(-k),re.translate((T.x1+T.x2)/2,Q,(T.y1+T.y2)/2),C.push(re)}}C.length&&a(li(C),b,0,0,0);let V=[];for(let T=-29;T<-20;T+=1.2)for(let X=7;X<13.5;X+=.9){let k=en(new ai(.32,0),"#9cc052","#4c7a2a",-.3,.3,.2,n);k.scale(1,.7,1),k.translate(T+n()*.2,.2,X),V.push(k)}a(li(V),new lt({vertexColors:!0,flatShading:!0}),0,0,0);let ce=[],G=[],Y=[],se=[];for(let T of t.trees){let X=ei(T.seed+1),k=T.s;if(T.kind==="oak"){let B=en(new ot(.32,.55,3.6,7),"#7a5a3a","#3e2a1a",-1.8,1.8,.1,X);B.scale(k,k,k),B.translate(T.x,1.8*k,T.y),ce.push(B);for(let Q=0;Q<4;Q++){let re=en(new ai(1.8-Q*.3,1),["#b4c860","#a8c25a","#c0c862"][T.seed%3],"#3f6a2a",-1.8,1.8,.15,X),H=re.attributes.position;for(let fe=0;fe<H.count;fe++){let ne=1+(X()-.5)*.22;H.setXYZ(fe,H.getX(fe)*ne,H.getY(fe)*ne,H.getZ(fe)*ne)}re.computeVertexNormals(),re.scale(k,k*.85,k),re.translate(T.x+(X()-.5)*1.4*k,(3.6+Q*1)*k,T.y+(X()-.5)*1.4*k),G.push(re)}}else{let B=en(new ot(.18,.3,2,6),"#6a4a2e","#3a2616",-1,1,.1,X);B.scale(k,k,k),B.translate(T.x,1*k,T.y),ce.push(B);for(let Q=0;Q<4;Q++){let re=en(new It(1.7-Q*.35,2,8),"#5f8a48","#24452a",-1,1,.12,X);re.scale(k,k,k),re.translate(T.x,(2.2+Q*1.15)*k,T.y),Y.push(re)}}}for(let T of t.rocks){let X=ei(T.seed+3),k=en(new Zn(T.r,1),"#cfc6b0","#5d5a52",-T.r,T.r,.15,X),B=k.attributes.position;for(let Q=0;Q<B.count;Q++){let re=1+(X()-.5)*.25;B.setXYZ(Q,B.getX(Q)*re,B.getY(Q)*re*.7,B.getZ(Q)*re)}if(k.computeVertexNormals(),k.rotateY(X()*6),k.translate(T.x,T.r*.25,T.y),se.push(k),X()<.6){let Q=en(new ze(T.r*.7,8,4,0,Math.PI*2,0,Math.PI*.35),"#9bb84a","#5d7f35",0,T.r,.2,X);Q.translate(T.x,T.r*.25+T.r*.12,T.y),se.push(Q)}}let te=(T=!0)=>new lt({vertexColors:T,flatShading:!0});ce.length&&a(li(ce),te(),0,0,0),G.length&&a(li(G),te(),0,0,0),Y.length&&a(li(Y),te(),0,0,0),se.length&&a(li(se.map(T=>T.index?T.toNonIndexed():T)),te(),0,0,0);let _e=en(new It(.07,.38,3),"#c4d97a","#5d7f35",-.19,.19,.2,n);_e.translate(0,.19,0);let Te=5200,we=new ji(_e,new lt({vertexColors:!0}),Te),Ye=new ji(new ai(.07,0),new lt({color:"#ffffff"}),700),ee=new Ve,ue=new Nt,L=new jt,Re=(T,X)=>Math.abs(X-d.y)<d.halfWidth+.4||Math.abs(T-Math.sin(X*.15)*1.2)<3&&X>-40&&X<31||t.houses.some(k=>Math.abs(T-k.x)<k.w/2+.3&&Math.abs(X-k.y)<k.d/2+.3)||Math.hypot(T,X-17)<8,xe=0;for(;xe<Te;){let T=(n()-.5)*110,X=-55+n()*95;if(Re(T,X))continue;L.set((n()-.5)*.5,n()*6,(n()-.5)*.5),ue.setFromEuler(L);let k=.7+n()*.9;ee.compose(new P(T,0,X),ue,new P(k,k,k)),we.setMatrixAt(xe++,ee)}let Ie=new Se;for(let T=0;T<700;T++){let X,k;do X=(n()-.5)*100,k=-50+n()*90;while(Re(X,k));ee.compose(new P(X,.18,k),ue.identity(),new P(1,1,1)),Ye.setMatrixAt(T,ee),Ye.setColorAt(T,Ie.set(["#f3e7a1","#e9b7d0","#ffffff","#b9c8ff","#ff9a7a"][T%5]))}i.add(we),i.add(Ye);let be=new lt({vertexColors:!0,flatShading:!0}),Me=[],Pe=[];for(let T=-120;T<=120;T+=14)Pe.push([T,-78-Math.abs(Math.sin(T))*14,1]);for(let T=-70;T<=40;T+=15)Pe.push([-78-Math.abs(Math.sin(T))*10,T,.85]),Pe.push([78+Math.abs(Math.cos(T))*10,T,.85]);for(let[T,X,k]of Pe){let B=ei(Math.abs(Math.round(T*7+X*13))+5),Q=(26+B()*30)*k,re=18+B()*10,H=new It(re,Q,9,5),fe=H.attributes.position;for(let me=0;me<fe.count;me++){let he=fe.getY(me),de=1+(B()-.5)*.35*(he<Q/2-.1?1:0);fe.setXYZ(me,fe.getX(me)*de,he+(B()-.5)*2,fe.getZ(me)*de)}H.computeVertexNormals();let ne=new Float32Array(fe.count*3),ye=new Se;for(let me=0;me<fe.count;me++){let he=(fe.getY(me)+Q/2)/Q;he>.68+B()*.08?ye.set("#f2f4f6"):ye.set("#7d8a8c").lerp(new Se("#5a5e50"),1-he),ne.set([ye.r,ye.g,ye.b],me*3)}H.setAttribute("color",new gt(ne,3)),H.translate(T,Q/2-3,X),Me.push(H)}a(li(Me.map(T=>T.index?T.toNonIndexed():T)),be,0,0,0,{shadow:!1});let R=a(new qt(4,18,1,8),f,-70,8,d.y-1,{ry:Math.PI/2,shadow:!1}),S=[];for(let T=0;T<3;T++){let X=new $e(new It(.15,.6,3),new Et({color:"#1a1a1a"}));X.rotation.x=Math.PI/2,i.add(X),S.push({b:X,a:T*2,rad:8+T*3,h:12+T})}return{sun:o,water:f,tick(T,X,k){for(let B of j){let{h:Q}=B,H=k&&Math.abs(k.x-Q.x)<Q.w/2+1.2&&k.y<Q.y+Q.d/2&&k.y>Q.y-Q.d/2-7?.28:1;if(!(Math.abs(B.fade-H)<.01)){B.fade+=(H-B.fade)*Math.min(1,X*6),Math.abs(B.fade-H)<.01&&(B.fade=H);for(let fe of B.own.values()){let ne=B.fade<1;fe.transparent!==ne&&(fe.transparent=ne,fe.depthWrite=!ne,fe.needsUpdate=!0),fe.opacity=B.fade}B.g.traverse(fe=>{fe.isMesh&&(fe.castShadow=B.fade>=1)})}}f.uniforms.time.value=T,x&&(x.scale.y=1+Math.sin(T*13)*.15,W.intensity=2.6+Math.sin(T*17)*.4);for(let B of J){let Q=(T*.25+B.off)%1;B.m.position.set(B.base.x+Q*1.2,B.base.y+Q*3.5,B.base.z-Q*.6),B.m.scale.setScalar(.5+Q*1.6),B.m.material.opacity=.45*(1-Q)}for(let B of ae){let Q=B.mesh.geometry.attributes.position;for(let re=0;re<Q.count;re++){let H=B.base[re*3];Q.setZ(re,Math.sin(T*3+H*4)*.08*H)}Q.needsUpdate=!0}for(let B of S)B.a+=X*.25,B.b.position.set(Math.cos(B.a)*B.rad,B.h,-20+Math.sin(B.a)*B.rad),B.b.rotation.z=-B.a}}}var rb,ob,jp=At(()=>{ci();Zh();Iu();rb="varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",ob=`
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
}`});var Lb={};function hm(){let i=innerWidth,e=innerHeight;Oi.setSize(i,e,!1),hn.aspect=i/e,hn.fov=i<e?52:36,hn.updateProjectionMatrix()}async function cb(){let i=[];try{let e=await fetch("bodies.json");e.ok&&(i=await e.json())}catch{}await Promise.all(i.map(async e=>{try{let t=await um(await Lu(()=>{},`${e}.txt`,4e6));e==="char_base_male"?kr.male=t.scene:e==="char_base_female"?kr.female=t.scene:e.startsWith("hair_")?kr.hair[e.slice(5)]=t.scene:e.startsWith("beard_")&&(kr.beard[e.slice(6)]=t.scene)}catch(t){console.warn("body file",e,t)}}))}function lb(){try{let i=JSON.parse(localStorage.getItem(lm));return i&&i.sex?i:null}catch{return null}}function Fs(){Bn&&(ln.remove(Bn.root),Bn.root.traverse(i=>{i.isMesh&&i.geometry.dispose()})),Bn=hc(Ge,{shieldModel:Zu,bodies:kr}),ln.add(Bn.root)}function Bs(){let i=ve("#cc-body"),e=ve("#cc-sex");e.innerHTML="";for(let[a,c]of[["male","Male"],["female","Female"]]){let l=document.createElement("button");l.type="button",l.textContent=c,l.className=Ge.sex===a?"on":"",l.onclick=()=>{if(Ge.sex===a)return;let h=Ge.name;Ge={...No(a),name:h},Fs(),Bs()},e.appendChild(l)}let t=ve("#cc-tabs .on")?.dataset.tab??"body";i.innerHTML="";let n=a=>{let c=document.createElement("h3");c.textContent=a,i.appendChild(c)},s=(a,c,l)=>{let h=document.createElement("label");h.className="cc-slider",h.innerHTML=`<span>${a}</span><input type="range" min="0" max="1" step="0.01">`;let u=h.querySelector("input");u.value=c(),u.oninput=()=>{l(+u.value),ub()},i.appendChild(h)},r=(a,c,l,h)=>{n(a);let u=document.createElement("div");u.className="cc-swatches",c.forEach((d,f)=>{let m=document.createElement("button");m.type="button",m.style.background=d,m.title=`${a} ${f+1}`,m.className=l()===f?"on":"",m.onclick=()=>{h(f),Fs(),Bs()},u.appendChild(m)}),i.appendChild(u)},o=(a,c,l,h)=>{n(a);let u=document.createElement("div");u.className="cc-choices",c.forEach((d,f)=>{let m=d[1]?.jaw!=null?d[0]:d[1],y=document.createElement("button");y.type="button",y.textContent=m,y.className=l()===f?"on":"",y.onclick=()=>{h(f),Fs(),Bs()},u.appendChild(y)}),i.appendChild(u)};if(t==="body"){Mt.zoom="body",n("Body proportions"),s("Height",()=>Ge.height,a=>{Ge.height=a});for(let[a,c]of tn.sliders.slice(1))s(c,()=>Ge.sliders[a],l=>{Ge.sliders[a]=l});r("Skin colour",tn.skins,()=>Ge.skin,a=>{Ge.skin=a})}else if(t==="face"){Mt.zoom="face",o("Face style",tn.faces[Ge.sex],()=>Ge.face,c=>{Ge.face=c,Ge.jaw=Ge.nose=Ge.brow=null});let a=tn.faces[Ge.sex][Ge.face][1];n("Fine tune"),s("Jaw",()=>Ge.jaw??a.jaw,c=>{Ge.jaw=c}),s("Nose",()=>Ge.nose??a.nose,c=>{Ge.nose=c}),s("Brow",()=>Ge.brow??a.brow,c=>{Ge.brow=c}),r("Eye colour",tn.eyes,()=>Ge.eyes,c=>{Ge.eyes=c})}else Mt.zoom="face",o("Hairstyle",tn.hair[Ge.sex],()=>Ge.hair,a=>{Ge.hair=a}),r("Hair colour",tn.hairColors,()=>Ge.hairColor,a=>{Ge.hairColor=a}),Ge.sex==="male"&&o("Facial hair",tn.facialHair,()=>Ge.facialHair,a=>{Ge.facialHair=a});ve("#cc-name").value=Ge.name??""}function ub(){clearTimeout(Qp),Qp=setTimeout(Fs,30)}function Vr(){let i=ve("#cc-name").value.trim(),e=/^[A-Za-z][A-Za-z'-]{1,15}$/.test(i);return ve("#cc-name-err").textContent=i&&!e?"Use 2 to 16 letters (an apostrophe or hyphen is fine).":"",ve("#cc-enter").disabled=!e,Ge.name=i,e}function db(){Ae=vp({rules:fm,classes:{[em]:cs},mobs:{[Qn.id]:Qn,[xn.id]:xn},seed:Math.random()*1e9|0,bounds:vt.bounds,obstacles:Ns.obstacles}),qe=Ae.spawnPlayer(em,vt.playerStart,Ge.name||"Hero"),Ae.setGear(qe,vt.startGear),Ae.get(qe).facing=-Math.PI/2;let i=0;for(let e of vt.mobs){let t=Ae.spawnMob(e.mob,e.pos),n=e.mob==="gnarlwood_brute"?Pu():Ou(i++);vn.add(n.root),Hn.push({id:t,def:e.mob==="gnarlwood_brute"?xn:Qn,view:n,plate:Mb(e.mob==="gnarlwood_brute"?xn:Qn)})}Xt=bp(vt.quest),Ae.drainEvents()}function fb(i){return Hn.find(e=>e.id===i)}function pb(){let i=document.createElement("canvas");i.width=128,i.height=128;let e=new an(i);e.colorSpace=at;let t=new Da(new vo({map:e,depthTest:!1,transparent:!0}));return t.scale.set(1.1,1.1,1),t.renderOrder=10,{spr:t,draw:(s,r)=>{let o=i.getContext("2d");o.clearRect(0,0,128,128),o.font="900 112px Cinzel, Georgia, serif",o.textAlign="center",o.textBaseline="middle",o.lineWidth=12,o.strokeStyle="#2a1a08",o.strokeText(s,64,70),o.fillStyle=r,o.fillText(s,64,70),e.needsUpdate=!0}}}function _b(){let i=ve("#skillbar");i.innerHTML="",Fo.forEach((e,t)=>{let n=cs.abilities.find(a=>a.id===e),s=document.createElement("div");if(!n){s.className="slot empty",s.title="Empty: armour skills come later",s.innerHTML=`<div class="key">${t+1}</div>`,i.appendChild(s);return}s.className="slot",s.dataset.id=n.id,s.innerHTML=`${Fp[n.icon]}<div class="cd"></div><div class="cdt"></div><div class="key">${t+1}</div><div class="cost">${n.cost.mana}</div><div class="lock"><svg viewBox="0 0 24 24"><path d="M7 10V7a5 5 0 0 1 10 0v3" fill="none" stroke="#e8d8b0" stroke-width="2.4"/><rect x="5" y="10" width="14" height="11" rx="2" fill="#e8d8b0"/><circle cx="12" cy="15" r="1.8" fill="#3a2a16"/></svg></div>`,i.appendChild(s),Ku.push({a:n,el:s,cd:s.querySelector(".cd"),cdt:s.querySelector(".cdt"),wasReady:!0,wasLocked:!0});let r=null,o=!1;s.addEventListener("pointerdown",a=>{a.preventDefault(),a.stopPropagation(),o=!1,kn?r=setTimeout(()=>{o=!0,tm(n)},420):Wr(n.id)}),s.addEventListener("pointerup",a=>{a.stopPropagation(),clearTimeout(r),kn&&(o?ku():Wr(n.id))}),s.addEventListener("pointerleave",()=>{clearTimeout(r),kn?o&&ku():ku()}),s.addEventListener("pointerenter",()=>{kn||tm(n)})})}function tm(i){let e=ve("#tip"),t=Ae&&!Ae.hasGear(Ae.get(qe),i.requires),n=vt.items[i.requires];e.innerHTML=`<h4>${i.name}${kn?"":` <small style="color:#c8b48c">(${xb[i.id]})</small>`}</h4><div class="meta">${i.cost.mana} mana \xB7 ${i.cooldown} s cooldown${i.range?` \xB7 ${i.range} m`:""}</div><div>${i.tooltip}</div>${t?`<div class="locked">Locked: needs the ${n.name}.</div>`:""}`,e.style.display="block"}function ku(){ve("#tip").style.display="none"}function nm(i,e){let t=e.map(n=>`<div class="aura ${n.bad?"bad":""}" title="${n.name}" style="background:${n.bg}">${n.label}<span>${n.left}</span></div>`).join("");i._last!==t&&(i.innerHTML=t,i._last=t)}function Ju(i){let e=ve("#err");e.textContent=i,e.style.opacity=1,mc=1.6}function Di(i,e,t=1.3){let n=ve("#banner");n.textContent=i,n.style.color=e||"",n.classList.add("on"),gc=t}function ds(i,e,t=5.5){let n=e??vb[i];if(!n||i&&rm.has(i))return;i&&rm.add(i);let s=ve("#hint");s.innerHTML=n,s.style.display="block",yc=t}function _n(i,e,t="",n=!1){let s=document.createElement("div");s.className=`ft ${t}`,s.textContent=e,ve("#hud").appendChild(s),xc.push({el:s,pos:i.clone().add(new P((Math.random()-.5)*.8,0,(Math.random()-.5)*.4)),t:0,life:n?1.3:1,big:n})}function om(i){return dc.copy(i).project(hn),{x:(dc.x*.5+.5)*innerWidth,y:(-dc.y*.5+.5)*innerHeight,behind:dc.z>1}}function Wu(i,e=""){let t=ve("#loot"),n=document.createElement("div");n.className=`loot ${e}`,n.innerHTML=i,t.appendChild(n),setTimeout(()=>n.remove(),4500)}function Mb(i){let e=document.createElement("div");return e.className="mplate",e.innerHTML=`<div class="pn">${i.name}${i.rank==="Elite"?" <em>Elite</em>":""}</div><div class="bar foe"><i class="v"></i></div><div class="bar cast"><i class="v"></i></div>`,ve("#plates").appendChild(e),{el:e,hp:e.querySelector(".foe i.v"),cast:e.querySelector(".cast"),castV:e.querySelector(".cast i.v")}}function _c(i,e,t,{yOff:n=0,dist:s=1.4,side:r=0}={}){let o=new _o({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});o.setSize(128,128);let a=new Er;a.add(new is("#fff4dd","#3a2a1a",2.2));let c=new Jn("#ffe2b0",2);c.position.set(1,2,3),a.add(c);let l=i.parent,h=i.position.clone(),u=i.rotation.clone();a.add(i),i.position.set(0,0,0),i.rotation.set(0,r,0),i.updateMatrixWorld(!0);let d=new Ft(30,1,.05,50);d.position.set(0,e+n,s),d.lookAt(0,e+n-.05,0),o.render(a,d);let f=o.domElement.toDataURL();return t&&(t.style.backgroundImage=`url(${f})`),l&&l.add(i),i.position.copy(h),i.rotation.copy(u),o.dispose(),f}function pm(i){let e=Ae.get(qe);return Hn.map(t=>Ae.get(t.id)).filter(t=>t.alive&&t.ai.state!=="evade"&&Pt(t.pos,e.pos)<i).sort((t,n)=>Pt(t.pos,e.pos)-Pt(n.pos,e.pos))}function bb(){let i=pm(20);if(!i.length)return;let e=Ae.get(qe),t=i.findIndex(n=>n.id===e.targetId);Ae.setTarget(qe,i[(t+1)%i.length].id)}function mm(i){let e=Ae.get(qe);if(!e.alive)return;let t=e.targetId?Ae.get(e.targetId):null;if(t&&t.alive&&t.ai?.state!=="evade"&&!i)return;let n=Hn.map(o=>Ae.get(o.id)).find(o=>o.alive&&o.ai.state==="combat"&&o.targetId===qe&&Pt(o.pos,e.pos)<12),s=pm(i?10:0)[0],r=n??s;r&&(!t||!t.alive||i&&Pt(r.pos,e.pos)<Pt(t.pos,e.pos)-2||t.ai?.state==="evade")&&Ae.setTarget(qe,r.id)}function Wr(i){if(ut.resume(),Cn!=="play"||ps)return;let e=Ae.get(qe),t=cs.abilities.find(r=>r.id===i);if(!Ae.hasGear(e,t.requires)){Ju(`Locked: you need the ${vt.items[t.requires].name}`),ut.error();return}if(mm(!0),i==="bulwark"&&e.targetId){let r=Ae.get(e.targetId);r&&(e.facing=Math.atan2(r.pos.y-e.pos.y,r.pos.x-e.pos.x))}let n=Ae.useAbility(qe,i),s=Ku.find(r=>r.a.id===i);return s&&(s.el.classList.add("flash"),setTimeout(()=>s.el.classList.remove("flash"),120)),n}function ym(i){let e=ve("#stick").getBoundingClientRect(),t=e.left+e.width/2,n=e.top+e.height/2,s=i.clientX-t,r=i.clientY-n,o=Math.hypot(s,r),a=e.width/2;o>a&&(s*=a/o,r*=a/o),Xr.x=s/a,Xr.y=r/a,ve("#knob").style.transform=`translate(${s}px,${r}px)`}function xm(i){Hu.setFromCamera(new ge(i.clientX/innerWidth*2-1,-(i.clientY/innerHeight)*2+1),hn);for(let n of Hs)if(Hu.intersectObject(n.view.root,!0).length){Pt(Ae.get(qe).pos,n.def.pos)<n.def.talkRange+1.5?vm(n):Ju("Walk closer to talk");return}let e=null,t=1e9;for(let n of Hn){if(!Ae.get(n.id).alive)continue;let r=Hu.intersectObject(n.view.root,!0)[0];r&&r.distance<t&&(t=r.distance,e=n)}e&&Ae.setTarget(qe,e.id)}function _m(){let i=Ae.get(qe);return Hs.find(e=>i.alive&&Pt(i.pos,e.def.pos)<=e.def.talkRange)}function Ec(){let i=_m();i&&vm(i)}function fc(i,e,t,n){ps=!0,Ae.setMoveIntent(qe,0,0),Fn.clear();let s=ve("#dialog");s.style.display="block",ve("#dlg-name").textContent=i.def.name,ve("#dlg-title").textContent=i.def.title,ve("#dlg-port").style.backgroundImage=`url(${zr.warden})`;let r=0,o=()=>{ve("#dlg-text").textContent=e[r];let a=r===e.length-1;ve("#dlg-ok").textContent=a?t:"Continue",ve("#dlg-ok").onclick=()=>{ut.resume(),a?(ju(),n?.()):(r++,o())}};o(),i.view.play("wave"),ut.whoosh(.2)}function ju(){ps=!1,ve("#dialog").style.display="none"}function vm(i){let e=Xt,t=vt.quest;e.state==="available"?fc(i,t.offer,t.accept,()=>{e.accept(),Ae.giveGear(qe,t.giveOnAccept),i.view.play("give"),am(t.giveOnAccept),setTimeout(()=>ds("cross",`<b>${t.name}:</b> ${t.progressHint}`,7),2600)}):e.state==="active"?fc(i,[`${e.progress} down, ${t.objective.count-e.progress} to go. ${t.progressHint}`],"On my way"):e.state==="ready"?fc(i,t.turnIn,t.complete,()=>{e.turnIn(),Ae.giveGear(qe,t.reward),i.view.play("give"),am(t.reward),Mm(300,cn(Ae.get(qe),3.2)),setTimeout(()=>{ve("#done").style.display="grid",ut.boom(.3)},2200)}):fc(i,[t.after],"Farewell")}function am(i){let e=vt.items[i];kt.equip(i,!0),wm(i,e.name,1,!0);let t=cs.abilities.filter(n=>n.requires===i).map(n=>n.name);Di(i==="sword"?"Sword equipped!":"Shield equipped!","#f6d27a",2),Wu(`Received: <em>${e.name}</em>`,"item"),Wu(`New skills: <em>${t.join(", ")}</em>`,"item"),ut.clang(1),Ni.push(Nr(vn,Ae.get(qe).pos,{radius:3,color:"#ffd27a",life:.6})),i==="sword"&&setTimeout(()=>ds("skills1",kn?"Tap a wolf to target it. Your sword swings by itself up close. Tap the glowing skills to use them.":"Click a wolf (or press <b>Tab</b>) to target it. Your sword swings by itself up close. Skills <b>1</b> Cleaving Strike and <b>2</b> Vanguard Charge are now unlocked.",7),9e3),i==="shield"&&setTimeout(()=>ds("skills2",`Shield skills unlocked: <b>${kn?"":"3 "}Shield Bash</b> interrupts gold cast bars, <b>${kn?"":"4 "}Bulwark</b> blocks (use it just before a hit for a Perfect Block), <b>${kn?"":"5 "}Challenging Roar</b> taunts.`,8),2500)}function Mm(i,e){for(Rn.cur+=i,e&&_n(e,`+${i} XP`,"xp");Rn.level<vc.length-1&&Rn.cur>=vc[Rn.level];)Rn.cur-=vc[Rn.level],Rn.level++,ve("#plvl").textContent=Rn.level,setTimeout(()=>{Di(`Level ${Rn.level}!`,"#e7b6ff",2.2),ut.clang(1.1),Ni.push(Nr(vn,Ae.get(qe).pos,{radius:2.6,color:"#d68cff",life:.7}))},400);bm()}function bm(){let i=vc[Rn.level]??1;ve("#xp i").style.transform=`scaleX(${Math.min(1,Rn.cur/i)})`,ve("#xp b").textContent=`Level ${Rn.level} \xB7 ${Rn.cur} / ${i} XP`}function wm(i,e,t,n=!1){let s=Xu.get(i)??{name:e,count:0,equipped:n};s.count+=t,Xu.set(i,s),Em(),!n&&ve("#bag").style.display!=="block"&&(qu+=t,ve("#bagcount").textContent=qu,ve("#bagcount").style.display="block")}function Em(){let i=ve("#baggrid");i.innerHTML="";let e=[...Xu.entries()];for(let t=0;t<15;t++){let n=document.createElement("div");n.className="bslot";let s=e[t];if(s){let[r,o]=s;n.innerHTML=`${wb[r]??"?"}${o.count>1?`<b>${o.count}</b>`:""}`,o.equipped&&(n.style.boxShadow="inset 0 0 6px #000,0 0 0 2px #d9a632"),n.onclick=()=>{ve("#bagtip").textContent=`${o.name}${o.equipped?" (equipped)":o.count>1?` \xD7${o.count}`:""}`}}i.appendChild(n)}}function Qu(i){let e=ve("#bag"),t=i??e.style.display!=="block";e.style.display=t?"block":"none",t&&(qu=0,ve("#bagcount").style.display="none")}function Eb(){let i=vt.bounds,e=Hr.ppm,t=(i.maxX-i.minX)*e,n=(i.maxY-i.minY)*e,s=document.createElement("canvas");s.width=t,s.height=n;let r=s.getContext("2d"),o=h=>(h-i.minX)*e,a=h=>(h-i.minY)*e;r.fillStyle="#5d7d3a",r.fillRect(0,0,t,n);for(let h=0;h<140;h++)r.fillStyle=`rgba(${h%2?"120,150,70":"70,100,40"},0.18)`,r.beginPath(),r.arc(h*97%88*e,h*53%80*e,(3+h%5)*e,0,7),r.fill();r.strokeStyle="#b59a68",r.lineWidth=3.2*e,r.lineCap="round",r.beginPath(),r.moveTo(o(0),a(i.maxY)),r.lineTo(o(0),a(-14)),r.lineTo(o(-1),a(-30)),r.stroke(),r.lineWidth=2.2*e,r.beginPath(),r.moveTo(o(-14),a(15)),r.lineTo(o(14),a(15)),r.stroke();let c=vt.river;r.fillStyle="#3d8fb0",r.fillRect(0,a(c.y-c.halfWidth),t,c.halfWidth*2*e),r.fillStyle="rgba(200,240,255,.35)",r.fillRect(0,a(c.y-.4),t,.8*e),r.fillStyle="#8a6438",r.fillRect(o(-c.bridgeHalfWidth),a(c.y-c.halfWidth-.6),c.bridgeHalfWidth*2*e,(c.halfWidth*2+1.2)*e),r.strokeStyle="#7a5a34",r.lineWidth=.4*e;for(let h of Ns.fences)r.beginPath(),r.moveTo(o(h.x1),a(h.y1)),r.lineTo(o(h.x2),a(h.y2)),r.stroke();for(let h of Ns.trees)r.fillStyle=h.kind==="pine"?"#2c5a2c":"#3e6e2a",r.beginPath(),r.arc(o(h.x),a(h.y),1.3*h.s*e,0,7),r.fill();r.fillStyle="#8f8a80";for(let h of Ns.rocks)r.beginPath(),r.arc(o(h.x),a(h.y),Math.max(.5,h.r)*e,0,7),r.fill();for(let h of Ns.houses)r.save(),r.translate(o(h.x),a(h.y)),r.rotate(-h.rot),r.fillStyle=h.roof==="thatch"?"#c9a250":"#b0553a",r.strokeStyle="#2a1a0c",r.lineWidth=.35*e,r.fillRect(-h.w/2*e,-h.d/2*e,h.w*e,h.d*e),r.strokeRect(-h.w/2*e,-h.d/2*e,h.w*e,h.d*e),r.restore();let l=r.createRadialGradient(t/2,n/2,Math.min(t,n)*.42,t/2,n/2,Math.max(t,n)*.62);l.addColorStop(0,"rgba(70,60,50,0)"),l.addColorStop(1,"rgba(70,60,50,.9)"),r.fillStyle=l,r.fillRect(0,0,t,n),Hr.bg=s}function Sb(i){Hr.bg||Eb();let e=Sm.width,t=Hr.ppm,n=vt.bounds,s=e/(Hr.view*2*t);We.save(),We.clearRect(0,0,e,e),We.beginPath(),We.arc(e/2,e/2,e/2,0,7),We.clip(),We.fillStyle="#4a4036",We.fillRect(0,0,e,e),We.translate(e/2,e/2),We.scale(s,s),We.drawImage(Hr.bg,-(i.pos.x-n.minX)*t,-(i.pos.y-n.minY)*t);let r=(h,u)=>[(h-i.pos.x)*t,(u-i.pos.y)*t];for(let h of Hn){let u=Ae.get(h.id);if(!u.alive)continue;let[d,f]=r(u.pos.x,u.pos.y);We.fillStyle=u.defId===xn.id?"#ff7a2a":"#e23a2a",We.strokeStyle="#000",We.lineWidth=2/s,We.beginPath(),We.arc(d,f,(u.defId===xn.id?9:6)/s,0,7),We.fill(),We.stroke(),i.targetId===h.id&&(We.strokeStyle="#ffd23a",We.lineWidth=3/s,We.beginPath(),We.arc(d,f,11/s,0,7),We.stroke())}let o=vt.npcs[0],[a,c]=r(o.pos.x,o.pos.y),l=Xt.state==="available"?"!":Xt.state==="ready"?"?":"";We.fillStyle="#ffd23a",We.beginPath(),We.arc(a,c,7/s,0,7),We.fill(),We.strokeStyle="#000",We.lineWidth=2/s,We.stroke(),l&&(We.font=`800 ${26/s}px Cinzel, serif`,We.textAlign="center",We.lineWidth=4/s,We.strokeText(l,a,c-10/s),We.fillText(l,a,c-10/s)),We.restore(),We.save(),We.translate(e/2,e/2),We.rotate(i.facing+Math.PI/2),We.fillStyle="#fff",We.strokeStyle="#000",We.lineWidth=3,We.beginPath(),We.moveTo(0,-16),We.lineTo(11,12),We.lineTo(0,6),We.lineTo(-11,12),We.closePath(),We.fill(),We.stroke(),We.restore()}function Tb(){let i=vt.quest,e=Xt,t=ve("#tracker"),n=`<h4>${i.name}</h4>`;e.state==="available"?n+='<div class="obj">Talk to <b>Warden Brannoc</b> in the village square.</div>':e.state==="active"?n+=`<div class="obj">${i.objective.text}: <b>${e.progress} / ${i.objective.count}</b></div><div class="sub">Across the bridge, north of the river.</div>`:e.state==="ready"?n+=`<div class="obj done">${i.objective.text}: <b>${i.objective.count} / ${i.objective.count}</b></div><div class="obj">Return to <b>Warden Brannoc</b>.</div>`:n+='<div class="obj done">Complete</div><div class="sub">Optional: the Gnarlwood Brute, north-east clearing (Elite).</div>',t._last!==n&&(t.innerHTML=n,t._last=n,t.classList.remove("pulse"),t.offsetWidth,t.classList.add("pulse"))}function Yu(){let i=Ae.get(qe);if(Xt.state==="available"||Xt.state==="ready")return vt.npcs[0].pos;if(Xt.state==="active"){let e=Hn.map(s=>Ae.get(s.id)).filter(s=>s.alive&&s.defId===Qn.id).sort((s,r)=>Pt(s.pos,i.pos)-Pt(r.pos,i.pos))[0],t=e?e.pos:{x:0,y:-20},n=vt.river;return(i.pos.y-n.y)*(t.y-n.y)<0&&Math.abs(i.pos.x)>n.bridgeHalfWidth-.4?{x:0,y:n.y+Math.sign(i.pos.y-n.y)*(n.halfWidth+2)}:t}return null}function Br(i){let e=Ui.get(i);e&&(e.remove(),Ui.delete(i),Mc.add(e))}function Rb(i){let e=Ae.get(qe);for(let t of Xt.onEvents(Ae,i,qe))t.type==="progress"&&(_n(cn(e,2.8),`${vt.quest.objective.text} ${t.progress}/${vt.quest.objective.count}`,"gold"),ut.clang(.5)),t.type==="ready"&&(Di("Quest objective complete!","#9fe870",2),ds("return","<b>Well done!</b> Return to <b>Warden Brannoc</b> in the village for your reward.",7));for(let t of i){let n=fb(t.id),s=Ae.get(t.id);switch(t.type){case"cast_start":n?((t.telegraph==="cone"||t.telegraph==="circle")&&(Br(t.id),Ui.set(t.id,Dp(vn,{shape:t.shape,center:t.center,dir:t.dir,windup:t.windup,color:t.interruptible?"#ffb21a":"#ff4a12"}))),Pt(s.pos,e.pos)<16&&ut.warn(t.ability==="root_slam"||t.ability==="sap_frenzy"||t.ability==="wolf_lunge"?.8:.35),(t.targetId===qe||t.ability==="root_slam"||t.ability==="sap_frenzy")&&ds(t.ability)):t.id===qe&&(t.ability==="cleaving_strike"&&(kt.play("cleave",{duration:.5}),ut.whoosh()),t.ability==="shield_bash"&&kt.play("bash"),t.ability==="challenging_roar"&&(kt.play("roar"),ut.roar(.6),Ni.push(Nr(vn,e.pos,{radius:8,color:"#ffcf6a",life:.5})),Di("Challenging Roar!","#ffcf6a")),t.ability==="bulwark"&&ut.clang(.4));break;case"swing":t.id===qe&&(kt.play(t.attack==="fist"?"punch":"swing",{duration:t.attack==="fist"?.42:.62}),ut.whoosh(t.attack==="fist"?.25:.5));break;case"dash_start":t.id===qe&&(kt.play("charge"),ut.whoosh(1));break;case"impact":{if(n){let r=Ui.get(t.id);r&&(r.impact(),Ui.delete(t.id),Mc.add(r)),t.ability==="root_slam"&&(yt.shake=.45,ut.boom(),Ni.push(Nr(vn,t.center,{radius:4.2,color:"#d8b27a",life:.5}))),(t.ability==="bark_swipe"||t.ability==="wolf_bite")&&ut.whoosh(.5),t.ability==="wolf_lunge"&&(Ni.push(Nr(vn,t.center,{radius:1.8,color:"#d8b27a",life:.35})),ut.whoosh(1)),t.ability==="grasping_roots"&&(Ni.push(Up(vn,t.center,xn.abilities.find(o=>o.id==="grasping_roots").shape.radius)),ut.crack()),t.ability==="sap_frenzy"&&(ut.roar(1),yt.shake=.3,Di("The Brute is enraged!","#ff5a3a"))}break}case"damage":{let r=Ae.get(t.id);if(n){n.view.flash();let o=t.crit||t.ability==="cleaving_strike"||t.ability==="shield_bash"||t.ability==="vanguard_charge";t.by===qe&&(Os=Math.max(Os,t.crit?.1:o?.075:.05),t.crit&&(yt.shake=Math.max(yt.shake,.18))),_n(cn(r,Li(r)+.2),t.crit?`${t.amount}!`:`${t.amount}`,t.crit?"crit":"",t.crit),ut.hit(t.crit?1.3:o?1:t.ability==="fist"?.5:.75)}else if(t.id===qe){if(t.perfect)break;let o=`-${t.amount}${t.blocked?" (blocked)":""}${t.absorbed?` (${t.absorbed} absorbed)`:""}`;_n(cn(r,2.4),t.amount===0&&t.absorbed?`Absorbed ${t.absorbed}`:o,t.amount===0?"info":"taken"),t.amount>45&&(yt.shake=Math.max(yt.shake,.25)),t.blocked?ut.clang(.7):ut.hurt(),t.amount>=25&&!kt.acting&&e.alive&&!e.cast&&kt.play("hit"),ve("#pf").animate([{boxShadow:"0 0 0 2px #f33,0 0 18px #f33"},{boxShadow:""}],300),e.hp/e.maxHp<.35&&ds("lowhp","<b>Low health!</b> Step away from the fight: out of combat you heal quickly.",5)}break}case"perfect_block":_n(cn(e,2.6),"PERFECT BLOCK","gold",!0),Di("Perfect Block!"),ut.clang(1.2),Os=.12,yt.shake=.2,kt.flashRune();break;case"interrupted":n&&(Br(t.id),_n(cn(s,Li(s)+.4),"INTERRUPTED","gold",!0),Di("Interrupted!"),ut.clang(1.1),Os=.12);break;case"cast_cancel":n&&Br(t.id);break;case"unstoppable":n&&_n(cn(s,Li(s)+.4),"Unstoppable","info");break;case"immune":n&&_n(cn(s,Li(s)+.2),"Evade","info");break;case"ability_fail":{let r={cooldown:"That skill is not ready yet",mana:"Not enough mana",range:"Out of range",no_target:"You have no target",stunned:"You cannot do that while stunned",dead:"You are dead"};t.id===qe&&r[t.reason]&&(Ju(r[t.reason]),ut.error());break}case"status":t.id===qe&&(t.status==="knockdown"||t.status==="root")&&_n(cn(e,2.6),t.status==="root"?"Rooted":"Knocked down","taken"),n&&t.status==="exposed"&&_n(cn(s,Li(s)+.6),"Exposed","info");break;case"absorb":t.id===qe&&_n(cn(e,2.6),`Shield ${t.amount}`,"info");break;case"alert":n&&(_n(cn(s,Li(s)+.5),"!","crit",!0),Pt(s.pos,e.pos)<14&&ut.roar(s.defId===Qn.id?.2:.35),Ae.hasGear(e,"sword")||ds("nosword","You have no weapon yet! Get back to <b>Warden Brannoc</b> in the village for a sword.",6));break;case"evade_start":n&&(Br(t.id),_n(cn(s,Li(s)+.4),"Evading","info"),e.targetId===t.id&&Ae.setTarget(qe,null));break;case"death":if(n&&(Mm(s.defId===xn.id?220:45,cn(s,Li(s)+.9)),Br(t.id),e.targetId===t.id&&Ae.setTarget(qe,null),ut.boom(s.defId===xn.id?.6:.2),s.defId===xn.id&&Di("The Gnarlwood Brute falls!","#9fe870",2)),t.id===qe){ve("#hint").style.display="none",ve("#dead").style.display="grid",ut.boom(.4);for(let r of[...Ui.keys()])Br(r)}break;case"loot":if(t.items?.length&&t.to===qe)for(let r of t.items)Wu(`Loot: <em>${r.name}</em> \xD7${r.count}`),wm(r.item,r.name,r.count);break;case"respawn":t.id===qe&&(ve("#dead").style.display="none",_n(cn(e,2.4),"Back in the village","heal"));break}}}function Am(i){requestAnimationFrame(Am);let e=Math.min(.1,(i-$u)/1e3);if($u=i,fs+=e,Cn==="create"||Cn==="loading")return Cb(e);if(Cn!=="play")return;let t=0,n=0;ps||((Fn.has("w")||Fn.has("arrowup"))&&(n+=1),(Fn.has("s")||Fn.has("arrowdown"))&&(n-=1),(Fn.has("d")||Fn.has("arrowright"))&&(t+=1),(Fn.has("a")||Fn.has("arrowleft"))&&(t-=1),ks!=null&&(t=Xr.x,n=-Xr.y));let s=t,r=-n,o=Math.hypot(s,r);for(o>1&&(s/=o,r/=o),bc&&({mx:s,my:r}=Pb(s,r)),Ae.setMoveIntent(qe,s,r),mm(!1),Gu+=e*Tm;Gu>=zu;)Ae.step(zu),Gu-=zu,Rb(Ae.drainEvents());let a=Ae.get(qe),c=Os>0?e*.05:e;Os=Math.max(0,Os-e),kt.root.position.set(a.pos.x,0,a.pos.y),kt.root.rotation.y=Math.PI/2-a.facing,kt.root.position.y=Vu(a.pos)?.31:0,kt.update(c,{moving:a.moving||!!a.dash,speed:Ae.has(a,"block")?.5:1,blocking:Ae.has(a,"block"),stunned:Ae.has(a,"knockdown")||Ae.has(a,"stun"),dead:!a.alive,dashing:!!a.dash,combat:Ae.inCombat(a)});for(let m of Hn){let y=Ae.get(m.id);m.view.root.position.set(y.pos.x,Vu(y.pos)?.31:0,y.pos.y),m.view.root.rotation.y=Math.PI/2-y.facing,m.view.root.visible=y.alive||!y._corpseGone;let g=y.cast;m.view.update(c,{moving:y.moving,fast:y.ai.state==="evade"||y.ai.state==="combat",cast:g?{abilityId:g.abilityId,phase:g.phase,progress:g.phase==="windup"?(Ae.time-g.start)/Math.max(.001,g.impactAt-g.start):1,recoveryT:Ae.time-g.impactAt}:null,enraged:Ae.has(y,"enraged"),stunned:Ae.ccd(y),dead:!y.alive,combat:y.ai.state==="combat"});let p=Ui.get(m.id);p&&g&&g.phase==="windup"&&p.update((Ae.time-g.start)/Math.max(.001,g.impactAt-g.start))}for(let m of Hs){let y=Pt(a.pos,m.def.pos)<9,g=Math.atan2(a.pos.y-m.def.pos.y,a.pos.x-m.def.pos.x),p=Math.PI/2-m.view.root.rotation.y,_=(y?g:m.def.facing)-p;_=Math.atan2(Math.sin(_),Math.cos(_)),m.view.root.rotation.y=Math.PI/2-(p+_*Math.min(1,e*4)),m.view.update(e,{});let b=Xt.state==="available"?["!","#ffd23a"]:Xt.state==="ready"?["?","#ffd23a"]:Xt.state==="active"?["?","#9a9a9a"]:null,v=b?b.join():"";m.state!==v&&(m.state=v,b&&m.marker.draw(...b),m.marker.spr.visible=!!b),m.marker.spr.position.y=2.75+Math.sin(fs*2.5)*.08}for(let m=Ni.length-1;m>=0;m--)Ni[m].tick()||Ni.splice(m,1);for(let[m,y]of[...Ui])y.tick()||Ui.delete(m);for(let m of Mc)m.tick()||Mc.delete(m);Fu.tick(fs,e,a.pos);let l=Yu(),h=l?Pt(l,a.pos):0;if(us.visible=!!l&&h>7&&a.alive&&!ps,us.visible){let m=Math.atan2(l.y-a.pos.y,l.x-a.pos.x);us.position.set(a.pos.x+Math.cos(m)*1.6,Vu(a.pos)?.33:.03,a.pos.y+Math.sin(m)*1.6),us.rotation.z=-m-Math.PI/2,us.material.opacity=.55+Math.sin(fs*5)*.25}let u=1-Bt.smoothstep(yt.dist,3.2,12),d=Bt.lerp(yt.pitch,.22,u);yt.target.lerp(new P(a.pos.x,Bt.lerp(1,kt?kt.height*.62:1.2,u),a.pos.y),1-Math.exp(-e*8));let f=new P(Math.sin(yt.yaw)*Math.cos(d),Math.sin(d),Math.cos(yt.yaw)*Math.cos(d)).multiplyScalar(yt.dist);if(hn.position.copy(yt.target).add(f),yt.shake>0){yt.shake=Math.max(0,yt.shake-e*1.6);let m=yt.shake*yt.shake*.9;hn.position.x+=(Math.random()-.5)*m,hn.position.y+=(Math.random()-.5)*m}hn.lookAt(yt.target),Fu.sun.position.set(yt.target.x-14,30,yt.target.z+12),Fu.sun.target.position.copy(yt.target),Ib(e),Oi.render(vn,hn)}function Vu(i){let e=vt.river;return Math.abs(i.x)<e.bridgeHalfWidth+.3&&Math.abs(i.y-e.y)<e.halfWidth+1.3}function Cb(i){if(!Bn){Oi.render(ln,hn);return}Mt.t+=i,dm*=.9,Bn.root.rotation.y=Mt.yaw+Math.sin(Mt.t*.3)*.08,Bn.update(i,{});let e=Bn.height;Mt.zoomWas!==Mt.zoom&&(Mt.zoomWas=Mt.zoom,Mt.zUser=null);let t=Mt.zUser??(Mt.zoom==="face"?1:0);Mt.z+=(t-Mt.z)*(1-Math.exp(-i*6));let n=Mt.z,s=Math.min(1,n),r=innerWidth>innerHeight;Bn.root.updateMatrixWorld(!0);let o=Bn.head.getWorldPosition(new P).y+.1,a=Bt.lerp,c=new P(r?a(.7,.32,s)*(1-Math.max(0,n-1)*1.2):0,a(e*.52,o,s),0),l=new P(c.x,c.y+a(.2,.03,s),a(r?4.3:6.2,r?1.35:1.9,s)-Math.max(0,n-1)*2.4);if(!r){let h=a(1.55,.46,s);c.y-=h,l.y-=h}hn.position.lerp(l,1-Math.exp(-i*10)),Mt.look=(Mt.look??c.clone()).lerp(c,1-Math.exp(-i*6)),hn.lookAt(Mt.look),Oi.render(ln,hn)}function Ib(i){let e=Ae.get(qe);uc(Bu,e.hp/e.maxHp,`${Math.ceil(e.hp)} / ${e.maxHp}`),Bu.abs.style.transform=`scaleX(${e.absorb>0?Math.min(1,e.absorb/e.maxHp):0})`,Bu.abs.style.left=`${e.hp/e.maxHp*100}%`,uc(mb,e.mana/e.maxMana,`${Math.floor(e.mana)} / ${e.maxMana}`),nm(ve("#pauras"),sm(e));let t=e.targetId?Ae.get(e.targetId):null,n=!!(t&&t.alive);if(ve("#tf").classList.toggle("hidden",!n),n){let o=t.def;ve("#tname").textContent!==o.name&&(ve("#tname").textContent=o.name,ve("#trank").textContent=`${o.level}`,ve("#tclass").textContent=o.rank==="Elite"?"Elite":"",ve("#tf").classList.toggle("elite",o.rank==="Elite"),ve("#tport").style.backgroundImage=`url(${zr[o.id]})`),uc(gb,t.hp/t.maxHp,`${Math.ceil(t.hp)} / ${t.maxHp}`),nm(ve("#tauras"),sm(t));let a=t.cast&&t.cast.phase==="windup"?t.cast:null;ve("#tcast").classList.toggle("on",!!a),a&&(ve("#tcast").classList.toggle("locked",!a.ab.interruptible),uc(yb,(Ae.time-a.start)/(a.impactAt-a.start),`${Ab[a.abilityId]}${a.ab.interruptible?" \xB7 interruptible":""}`))}for(let o of Hn){let a=Ae.get(o.id);if(!(a.alive&&Pt(a.pos,e.pos)<22)){o.plate.el.style.display!=="none"&&(o.plate.el.style.display="none");continue}let l=om(new P(a.pos.x,Li(a)+.25,a.pos.y));o.plate.el.style.display=l.behind?"none":"block",o.plate.el.style.transform=`translate(${l.x}px,${l.y}px) translate(-50%,-100%)`,o.plate.el.classList.toggle("targeted",e.targetId===o.id),o.plate.el.classList.toggle("angry",a.ai.state==="combat"),o.plate.hp.style.transform=`scaleX(${a.hp/a.maxHp})`;let h=a.cast&&a.cast.phase==="windup"?a.cast:null;o.plate.cast.classList.toggle("on",!!h),h&&(o.plate.cast.classList.toggle("locked",!h.ab.interruptible),o.plate.castV.style.transform=`scaleX(${(Ae.time-h.start)/(h.impactAt-h.start)})`)}let s=_m(),r=ve("#talk");s&&!ps?(r.style.display="block",r.textContent=kn?`Talk to ${s.def.name}`:`Press E to talk to ${s.def.name}`):r.style.display="none";for(let o of Ku){let a=!Ae.hasGear(e,o.a.requires);o.el.classList.toggle("locked",a),o.wasLocked&&!a&&(o.el.classList.remove("unlock"),o.el.offsetWidth,o.el.classList.add("unlock")),o.wasLocked=a;let c=Ae.cooldownLeft(e,o.a.id);o.cd.style.setProperty("--a",`${(c>0?c/o.a.cooldown:0)*360}deg`),o.cdt.textContent=c>0?c<3?c.toFixed(1):Math.ceil(c):"",o.el.classList.toggle("nomana",!a&&e.mana<o.a.cost.mana),o.el.classList.toggle("range",!!(o.a.requiresTarget&&t&&t.alive&&Pt(t.pos,e.pos)>o.a.range+t.radius)),o.el.classList.toggle("active",o.a.id==="bulwark"&&Ae.has(e,"block"));let l=c<=0;l&&!o.wasReady&&(o.el.classList.remove("ready-pop"),o.el.offsetWidth,o.el.classList.add("ready-pop")),o.wasReady=l}Tb(),Sb(e);for(let o=xc.length-1;o>=0;o--){let a=xc[o];a.t+=i;let c=a.t/a.life,l=om(a.pos.clone().add(new P(0,c*1.4,0)));a.el.style.left=`${l.x}px`,a.el.style.top=`${l.y}px`,a.el.style.opacity=c<.7?1:1-(c-.7)/.3;let h=a.big?1+Math.max(0,.5-a.t*4):1+Math.max(0,.3-a.t*3);a.el.style.transform=`translate(-50%,-50%) scale(${h})`,c>=1&&(a.el.remove(),xc.splice(o,1))}mc>0&&(mc-=i,mc<=0&&(ve("#err").style.opacity=0)),gc>0&&(gc-=i,gc<=0&&ve("#banner").classList.remove("on")),yc>0&&(yc-=i,yc<=0&&(ve("#hint").style.display="none")),e.alive||(ve("#deadt").textContent=`Back in the village in ${Math.max(0,Math.ceil(fm.playerRespawnDelay-(Ae.time-e.deadAt)))}\u2026`)}function Pb(){let i=Ae.get(qe);if(!i.alive)return{mx:0,my:0};if(ps)return fs-pc>.6&&(pc=fs,ve("#dlg-ok").click()),{mx:0,my:0};let e=(r,o=.5)=>{let a=Pt(r,i.pos);return a>o?{mx:(r.x-i.pos.x)/a,my:(r.y-i.pos.y)/a}:{mx:0,my:0}},t=Hn.map(r=>Ae.get(r.id)).find(r=>r.alive&&r.ai.state==="combat"&&r.targetId===qe&&r.defId===Qn.id);if(Xt.state==="available"||Xt.state==="ready"||Xt.state==="done"&&!cm.includes("done")){if(Xt.state==="done")return cm.push("done"),{mx:0,my:0};if(!t){let r=Hs[0];if(Pt(r.def.pos,i.pos)<=r.def.talkRange-.5)return fs-pc>.6&&(pc=fs,Ec()),{mx:0,my:0};let o=Yu()??r.def.pos,a=vt.river,c=i.pos.y<a.y+a.halfWidth+1&&Math.abs(i.pos.x)>1?{x:0,y:i.pos.y<a.y-a.halfWidth-1?a.y-a.halfWidth-2:a.y+a.halfWidth+2}:o;return e(Pt(c,i.pos)<.8?{x:0,y:a.y+a.halfWidth+3}:c)}}if(Xt.state==="done")return{mx:0,my:0};let n=t??(()=>{let r=Yu();return r?{pos:r,waypoint:!0}:null})();if(!n)return{mx:0,my:0};if(n.waypoint){let r=Hn.map(o=>Ae.get(o.id)).filter(o=>o.alive&&o.defId===Qn.id).sort((o,a)=>Pt(o.pos,i.pos)-Pt(a.pos,i.pos))[0];return r&&Pt(r.pos,i.pos)<8&&Math.sign(r.pos.y-vt.river.y)===Math.sign(i.pos.y-vt.river.y)?(Ae.setTarget(qe,r.id),s(r)):e(n.pos)}return Ae.setTarget(qe,n.id),s(n);function s(r){let o=Pt(r.pos,i.pos),a=r.cast;if(a&&a.phase==="windup"&&a.abilityId==="wolf_lunge"&&Pt(a.point,i.pos)<2.2){let c=i.pos.x-a.point.x,l=i.pos.y-a.point.y,h=Math.hypot(c,l)||1;return{mx:-l/h,my:c/h}}return o>6&&Ae.canUse(qe,"vanguard_charge")===null&&Wr("vanguard_charge"),o<3&&Ae.canUse(qe,"cleaving_strike")===null&&Wr("cleaving_strike"),o>1.9?{mx:(r.pos.x-i.pos.x)/o,my:(r.pos.y-i.pos.y)/o}:{mx:0,my:0}}}var ve,kn,ab,bc,lm,ui,Oi,hn,ut,um,Zu,kr,ln,Ge,Bn,Mt,dm,hb,Qp,vn,Ns,Fu,fm,Ae,qe,Xt,Hn,Hs,kt,em,wc,Bu,mb,gb,yb,uc,P1,Ku,Fo,xb,im,sm,mc,gc,yc,rm,vb,xc,dc,zr,Fn,Pt,yt,Gr,ks,Xr,gm,Hu,ps,vc,Rn,wb,Xu,qu,Hr,Sm,We,us,Ui,Mc,Ni,Os,Ab,cn,Li,Cn,zu,Gu,$u,Tm,fs,cm,pc,Rm=At(()=>{ci();pp();Mp();wp();Sp();Tp();Rp();Cp();Ip();Pp();Iu();Op();Bp();Hp();zp();Zp();Kp();jp();ve=i=>document.querySelector(i),kn=matchMedia("(pointer:coarse)").matches,ab=new URLSearchParams(location.search),bc=ab.get("auto"),lm="ags.character.v1",ui=ve("#game"),Oi=new _o({canvas:ui,antialias:!0,preserveDrawingBuffer:!!bc});Oi.setPixelRatio(Math.min(devicePixelRatio,kn?1.75:2));Oi.shadowMap.enabled=!0;Oi.shadowMap.type=Ph;Oi.toneMapping=Dh;Oi.toneMappingExposure=1.05;hn=new Ft(36,1,.1,300);addEventListener("resize",hm);hm();ut=kp(),um=i=>new Promise((e,t)=>new sc().parse(i,"",e,t)),Zu=null,kr={male:null,female:null,hair:{},beard:{}};ln=new Er;ln.background=new Se("#1c140d");ln.fog=new As("#1c140d",8,18);{ln.add(new is("#ffe9c8","#3a2a1a",1.4));let i=new Jn("#ffe2b0",2.6);i.position.set(2.5,4,3.5),i.castShadow=!0,i.shadow.mapSize.set(2048,2048),i.shadow.bias=-8e-4,i.shadow.normalBias=.03,ln.add(i);let e=new Jn("#7fd8e0",1.6);e.position.set(-3,2.5,-3),ln.add(e);let t=new Kn("#ff9a40",6,8,2);t.position.set(-2.2,.6,1.5),ln.add(t);let n=new $e(new ot(1.1,1.25,.25,32),new Je({color:"#6b5a48",roughness:.85}));n.position.y=-.125,n.receiveShadow=!0,ln.add(n);let s=new $e(new Sn(1.12,.03,8,64),new Je({color:"#d9a632",metalness:.8,roughness:.3}));s.rotation.x=Math.PI/2,ln.add(s);let r=new $e(new ri(12,48),new Je({color:"#2a2016",roughness:1}));r.rotation.x=-Math.PI/2,r.position.y=-.25,r.receiveShadow=!0,ln.add(r);for(let o=0;o<2;o++){let a=new $e(new qt(1,3),new Je({color:"#2f7f86",side:Rt}));a.position.set(o?2.2:-2.2,1.6,-2.6),ln.add(a);let c=new $e(new je(1.1,.12,.12),new Je({color:"#d9a632",metalness:.7}));c.position.set(o?2.2:-2.2,3.1,-2.6),ln.add(c)}}Ge=lb()??No("male"),Bn=null,Mt={yaw:0,zoom:"body",t:0,z:0,zWant:0,zUser:null},dm=0;hb={male:["Aldric","Bren","Corvan","Doran","Edric","Garrow","Halden","Kael","Torvin","Rowan"],female:["Aelys","Brenna","Cerys","Elowen","Isolde","Maren","Nessa","Rhosyn","Sorcha","Talia"]};Qp=0;for(let i of document.querySelectorAll("#cc-tabs button"))i.onclick=()=>{document.querySelectorAll("#cc-tabs button").forEach(e=>e.classList.toggle("on",e===i)),Bs()};ve("#cc-random-name").onclick=()=>{let i=hb[Ge.sex];Ge.name=i[Math.floor(Math.random()*i.length)],ve("#cc-name").value=Ge.name,Vr()};ve("#cc-randomize").onclick=()=>{let i=Math.random;Ge={...Ge,height:i(),sliders:Object.fromEntries(Object.keys(Ge.sliders).map(e=>[e,.15+i()*.7])),face:Math.floor(i()*6),jaw:null,nose:null,brow:null,hair:Math.floor(i()*6),hairColor:Math.floor(i()*12),facialHair:Math.floor(i()*6),skin:Math.floor(i()*12),eyes:Math.floor(i()*10)},Fs(),Bs()};ve("#cc-name").addEventListener("input",Vr);ve("#cc-name").addEventListener("keydown",i=>{i.stopPropagation(),i.key==="Enter"&&Vr()&&ve("#cc-enter").click()});{let i=null,e=new Map;ui.addEventListener("pointerdown",n=>{Cn==="create"&&(i={x:n.clientX},e.set(n.pointerId,{x:n.clientX,y:n.clientY}))}),addEventListener("pointermove",n=>{if(Cn!=="create")return;let s=e.get(n.pointerId);if(s&&e.size>=2){let r=[...e.entries()].find(([c])=>c!==n.pointerId)[1],o=Math.hypot(s.x-r.x,s.y-r.y),a=Math.hypot(n.clientX-r.x,n.clientY-r.y);Mt.zUser=Bt.clamp((Mt.zUser??Mt.z)+(a-o)*.004,0,1.25),s.x=n.clientX,s.y=n.clientY;return}s&&(s.x=n.clientX,s.y=n.clientY),i&&(dm=0,Mt.yaw+=(n.clientX-i.x)*.01,i.x=n.clientX)});let t=n=>{e.delete(n.pointerId),e.size||(i=null)};addEventListener("pointerup",t),addEventListener("pointercancel",t),ui.addEventListener("wheel",n=>{Cn==="create"&&(Mt.zUser=Bt.clamp((Mt.zUser??Mt.z)-n.deltaY*.0015,0,1.25))},{passive:!0})}vn=new Er,Ns=Ep(vt),Fu=Jp(vn,vt,Ns),fm={...Ap,graveyard:vt.graveyard},Hn=[],Hs=[],kt=null,em=cs.id;for(let i of vt.npcs){let e=hc("warden");e.root.position.set(i.pos.x,0,i.pos.y),e.root.rotation.y=Math.PI/2-i.facing,vn.add(e.root);let t=pb();t.spr.position.set(i.pos.x,2.75,i.pos.y),vn.add(t.spr),Hs.push({def:i,view:e,marker:t,state:""})}wc=i=>({v:i.querySelector("i.v"),lag:i.querySelector("i.lag"),abs:i.querySelector("i.absorb"),b:i.querySelector("b")}),Bu=wc(ve("#php")),mb=wc(ve("#pmp")),gb=wc(ve("#thp")),yb=wc(ve("#tcast")),uc=(i,e,t)=>{e=Math.max(0,Math.min(1,e)),i.v.style.transform=`scaleX(${e})`,i.lag&&(i.lag.style.transform=`scaleX(${e})`),i.b&&t!=null&&(i.b.textContent=t)},P1=Object.fromEntries(cs.abilities.map(i=>[i.id,i.requires])),Ku=[],Fo=["cleaving_strike","vanguard_charge","shield_bash","bulwark","challenging_roar",null,null],xb=Object.fromEntries(Fo.map((i,e)=>[i,e+1]));im={block:{name:"Bulwark",label:"\u26E8",bg:"#1f5b61"},absorb:{name:"Roar shield",label:"\u25C8",bg:"#5a5a7a"},root:{name:"Rooted",label:"\u2307",bg:"#4a3018",bad:!0},knockdown:{name:"Knocked down",label:"\u2736",bg:"#6a2a10",bad:!0},stun:{name:"Stunned",label:"\u2736",bg:"#6a5a10",bad:!0},daze:{name:"Dazed",label:"~",bg:"#5a5a10",bad:!0},exposed:{name:"Exposed: takes 30% more damage",label:"\u2694",bg:"#7a1a50",bad:!0},enraged:{name:"Frenzy",label:"\u2668",bg:"#8a2a08"},taunted:{name:"Taunted",label:"!",bg:"#6a3a10",bad:!0}},sm=i=>Object.entries(i.statuses).filter(([e,t])=>im[e]&&t.until>Ae.time).map(([e,t])=>({...im[e],left:t.until-Ae.time>60?"":Math.ceil(t.until-Ae.time)})),mc=0,gc=0,yc=0;rm=new Set,vb={wolf_lunge:"<b>Lunge!</b> The wolf is crouching to leap at the circle. Step out of it.",bark_swipe:"<b>Bark Swipe:</b> step out of the cone, or press <b>Bulwark</b> just before it lands for a <b>Perfect Block</b>.",root_slam:"<b>Root Slam!</b> Run out of the circle now. It cannot be interrupted.",grasping_roots:"<b>Grasping Roots</b> under you. <b>Shield Bash</b> it (gold bar = interruptible) or step out.",sap_frenzy:"<b>Sap Frenzy:</b> it is about to enrage. <b>Shield Bash</b> interrupts the roar."};xc=[];dc=new P;zr={},Fn=new Set;addEventListener("keydown",i=>{if(Cn!=="play"||i.repeat)return;let e=i.key.toLowerCase();if(Fn.add(e),ps){e==="escape"&&ju(),(e==="e"||e==="enter"||e===" ")&&(i.preventDefault(),ve("#dlg-ok").click());return}let t=Number(i.key);t>=1&&t<=Fo.length&&Fo[t-1]&&Wr(Fo[t-1]),e==="tab"&&(i.preventDefault(),bb()),e==="escape"&&Ae.setTarget(qe,null),(e==="e"||e==="f")&&Ec(),(e==="b"||e==="i")&&Qu()});addEventListener("keyup",i=>Fn.delete(i.key.toLowerCase()));addEventListener("blur",()=>Fn.clear());Pt=(i,e)=>Math.hypot(i.x-e.x,i.y-e.y);yt={yaw:0,pitch:.94,dist:16.5,target:new P(0,0,20),shake:0};ui.addEventListener("contextmenu",i=>i.preventDefault());ui.addEventListener("wheel",i=>{Cn==="play"&&(yt.dist=Bt.clamp(yt.dist+i.deltaY*.012*(yt.dist/12),3.2,26))},{passive:!0});Gr=new Map,ks=null,Xr={x:0,y:0};ui.addEventListener("pointerdown",i=>{if(Cn==="play"){if(ut.resume(),ui.setPointerCapture(i.pointerId),Gr.set(i.pointerId,{x:i.clientX,y:i.clientY,sx:i.clientX,sy:i.clientY}),i.pointerType==="touch"&&i.clientX<innerWidth*.45&&i.clientY>innerHeight*.35&&ks==null){ks=i.pointerId,ym(i);return}i.button===0&&i.pointerType==="mouse"&&xm(i)}});ui.addEventListener("pointermove",i=>{let e=Gr.get(i.pointerId);if(e){if(i.pointerId===ks){ym(i);return}if(Gr.size>=2&&i.pointerType==="touch"){let t=[...Gr.entries()].filter(([n])=>n!==i.pointerId&&n!==ks);if(t.length){let n=t[0][1],s=Math.hypot(e.x-n.x,e.y-n.y),r=Math.hypot(i.clientX-n.x,i.clientY-n.y);yt.dist=Bt.clamp(yt.dist*(s/Math.max(1,r)),3.2,26)}}e.x=i.clientX,e.y=i.clientY}});gm=i=>{let e=Gr.get(i.pointerId);if(Gr.delete(i.pointerId),i.pointerId===ks){ks=null,Xr.x=Xr.y=0,ve("#knob").style.transform="";return}i.pointerType==="touch"&&e&&Math.hypot(e.x-e.sx,e.y-e.sy)<10&&xm(i)};ui.addEventListener("pointerup",gm);ui.addEventListener("pointercancel",gm);Hu=new ja;ve("#talk").addEventListener("pointerdown",i=>{i.preventDefault(),i.stopPropagation(),Ec()});ps=!1;ve("#dlg-x").onclick=ju;vc=[0,200,450,800,1250],Rn={level:1,cur:0};wb={sword:'<svg viewBox="0 0 32 32"><path d="M23 4 L28 4 L28 9 L14 23 L9 18Z" fill="#dfe6ee" stroke="#3a4048" stroke-width="1.4"/><path d="M7 16 L16 25" stroke="#b8862e" stroke-width="3" stroke-linecap="round"/><path d="M10 22 L5 27" stroke="#6a4020" stroke-width="3.2" stroke-linecap="round"/><circle cx="4.5" cy="27.5" r="2" fill="#d9a632"/></svg>',shield:'<svg viewBox="0 0 32 32"><path d="M6 5 H26 V15 C26 22, 20 27, 16 29 C12 27, 6 22, 6 15Z" fill="#2f7f86" stroke="#d9a632" stroke-width="2"/><path d="M16 7 V26 M8 13 H24" stroke="#f6d27a" stroke-width="1.6"/></svg>',mossy_pelt:'<svg viewBox="0 0 32 32"><path d="M6 8 C10 4, 22 4, 26 8 L28 20 C24 22, 24 27, 20 27 L12 27 C8 27, 8 22, 4 20Z" fill="#7a6a52" stroke="#2a1e10" stroke-width="1.4"/><path d="M8 10 C14 8, 18 8, 24 10" stroke="#6c9a3a" stroke-width="3" fill="none" stroke-linecap="round"/></svg>',wolf_fang:'<svg viewBox="0 0 32 32"><path d="M10 5 C16 6, 22 6, 24 5 C24 14, 20 23, 15 28 C14 20, 12 12, 10 5Z" fill="#f2ead8" stroke="#5a4a30" stroke-width="1.4"/></svg>'},Xu=new Map;qu=0;ve("#bagbtn").addEventListener("pointerdown",i=>{i.preventDefault(),i.stopPropagation(),ut.resume(),Qu()});ve("#bagx").addEventListener("pointerdown",i=>{i.preventDefault(),i.stopPropagation(),Qu(!1)});Em();Hr={ppm:6,bg:null,view:30};Sm=ve("#minimap"),We=Sm.getContext("2d");us=new $e(new Cr((()=>{let i=new oi;return i.moveTo(0,.55),i.lineTo(.32,0),i.lineTo(.12,.05),i.lineTo(.12,-.35),i.lineTo(-.12,-.35),i.lineTo(-.12,.05),i.lineTo(-.32,0),i.closePath(),i})()),new Et({color:"#ffd27a",transparent:!0,opacity:.8,depthWrite:!1}));us.rotation.x=-Math.PI/2;us.renderOrder=3;vn.add(us);Ui=new Map,Mc=new Set,Ni=[],Os=0,Ab=Object.fromEntries([...xn.abilities,...Qn.abilities,...cs.abilities].map(i=>[i.id,i.name])),cn=(i,e)=>new P(i.pos.x,e,i.pos.y),Li=i=>i.defId===xn.id?3.6:1.7;Cn="loading",zu=1/60,Gu=0,$u=performance.now(),Tm=1,fs=0;cm=[],pc=0;window.__game={get world(){return Ae},get quest(){return Xt},pid:()=>qe,mobs:Hn,npcs:Hs,cam:yt,press:Wr,tryTalk:Ec,get mode(){return Cn},get preview(){return Bn},get hero(){return kt},camera:hn,stageCam:Mt,setSpeed:i=>{Tm=i},get look(){return Ge},set look(i){Ge=i,Fs(),Bs()},layout:Ns};requestAnimationFrame(Am);_b();Promise.all([Lu(()=>{},"shield.txt",12e4).then(um).then(i=>{Zu=i.scene}).catch(i=>console.warn("shield model",i)),cb()]).finally(()=>{try{let i=Ou(0);zr[Qn.id]=_c(i.root,1,null,{dist:1.6,side:.5,yOff:.05});let e=Pu();zr[xn.id]=_c(e.root,2.35,null,{dist:3.2,yOff:.1}),zr.warden=_c(Hs[0].view.root,1.74,null,{dist:1})}catch(i){console.warn("portraits",i)}Fs(),Bs(),Vr(),Cn="create",ve("#loading").style.display="none",ve("#creator").style.display="block",window.__ready=!0,bc&&(Ge.name=Ge.name||"Tester",ve("#cc-name").value=Ge.name,Vr(),ve("#cc-enter").click())});ve("#cc-enter").onclick=()=>{if(Vr()){ut.resume();try{localStorage.setItem(lm,JSON.stringify(Ge))}catch{}ve("#creator").style.display="none",ve("#portal").style.display="grid",ve("#portal-name").textContent=Ge.name,setTimeout(()=>{db(),kt=hc(Ge,{shieldModel:Zu,bodies:kr}),vn.add(kt.root),ve("#pname").textContent=Ge.name,zr.player=_c(kt.root,kt.height*.955,ve("#pport"),{dist:1.05}),Cn="play",$u=performance.now(),ve("#hud").style.display="block",bm(),setTimeout(()=>{ve("#portal").classList.add("out"),setTimeout(()=>{ve("#portal").style.display="none"},900)},300),Di(vt.name,"#f6d27a",2.4),setTimeout(()=>ds("start",kn?"Use the stick to walk. Find <b>Warden Brannoc</b> (the gold <b>!</b>) in the village square.":"<b>W A S D</b> to walk. Find <b>Warden Brannoc</b> (the gold <b>!</b>) in the village square and press <b>E</b> to talk.",8),2400)},bc?50:900)}};ve("#again").onclick=()=>{ve("#done").style.display="none"};ve("#newchar").onclick=()=>{location.reload()}});var Db=(()=>{try{let i=document.createElement("canvas");return!!(i.getContext("webgl2")||i.getContext("webgl"))}catch{return!1}})();Db?Promise.resolve().then(()=>(Rm(),Lb)):document.querySelector("#loading p").textContent="This game needs 3D graphics (WebGL). Try another browser, or turn on hardware acceleration in this one.";})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
