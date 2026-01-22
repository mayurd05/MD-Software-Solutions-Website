var nsOptions = {
	sliderId: 'ninja-slider',
	transitionType: 'slide',
	autoAdvance: true,
	rewind: false,
	n: true,
	delay: 'default',
	transitionSpeed: 'default',
	aspectRatio: '9:6', // "?:100%" is for responsive scaling based on window height
	initSliderByCallingInitFunc: false,
	shuffle: false,
	startSlideIndex: 0,
	navigateByTap: true,
	pauseOnHover: false,
	keyboardNav: true,
	before: null,
};

var nslider = new NinjaSlider(nsOptions);

/*! Ninja Slider v2025.11.11 Copyright www.menucool.com */
/* ------------------------------------------------------------
 * License: Custom Free-to-Use License
 * Terms of use:
 * - Free for personal and commercial use.
 * - Redistribution as part of another product is allowed
 * - You may modify this widget for your own projects.
 * - You may NOT resell this widget as a standalone product.
 * - You may NOT remove or alter this copyright and license notice.
 * ------------------------------------------------------------*/
function NinjaSlider(d) {
	'use strict';
	if (typeof String.prototype.trim !== 'function') {
		String.prototype.trim = function () {
			return this.replace(/^\s+|\s+$/g, '');
		};
	}
	var u = 'length',
		a = d.sliderId;
	var D = function (e) {
		var i = e.childNodes;
		var n = [];
		if (i) {
			for (var t = 0, a = i[u]; t < a; t++) {
				if (i[t].nodeType == 1) n.push(i[t]);
			}
		}
		return n;
	};
	var v = function (e, i) {
		return e.getAttribute(i);
	};
	var H = function (e, i) {
		return e.getElementsByTagName(i);
	};
	var r = document,
		V = 'documentElement',
		o = 'addEventListener',
		s = 'className',
		p = 'height',
		l = 'zIndex',
		W = 'backgroundImage';
	var F = function (e) {
		var i = e.childNodes;
		if (i && i[u]) {
			var n = i[u];
			while (n--) {
				if (i[n].nodeType != 1) {
					i[n][c].removeChild(i[n]);
				}
			}
		}
	};
	var h = function (e, i, n) {
		if (e[o]) e[o](i, n, false);
		else if (e.attachEvent) e.attachEvent('on' + i, n);
	};
	var j = function (e) {
		if (e && e.stopPropagation) {
			e.stopPropagation();
		} else if (window.event) {
			window.event.cancelBubble = true;
		}
	};
	var X = function (e) {
		var i = e || window.event;
		if (i.preventDefault) i.preventDefault();
		else if (i) i.returnValue = false;
	};
	var Y = function (e) {
		if (typeof e[g].webkitAnimationName != 'undefined') var i = '-webkit-';
		else i = '';
		return i;
	};
	var e = function () {
		var e = H(r, 'head');
		if (e[u]) {
			var i = r.createElement('style');
			e[0].appendChild(i);
			return i.sheet ? i.sheet : i.styleSheet;
		} else return 0;
	};
	var m = function () {
		return Math.random();
	};
	var y = setTimeout,
		c = 'parentNode',
		s = 'className',
		g = 'style',
		G = 'paddingTop';
	var n, U, t, f, b, i;
	var $ = {};
	var w = {};
	var x;
	n = (navigator.msPointerEnabled || navigator.pointerEnabled) && (navigator.msMaxTouchPoints || navigator.maxTouchPoints);
	U = 'ontouchstart' in window || (window.DocumentTouch && r instanceof DocumentTouch) || n;
	var q = function () {
		if (U) {
			if (navigator.pointerEnabled) {
				t = 'pointerdown';
				f = 'pointermove';
				b = 'pointerup';
			} else if (navigator.msPointerEnabled) {
				t = 'MSPointerDown';
				f = 'MSPointerMove';
				b = 'MSPointerUp';
			} else {
				t = 'touchstart';
				f = 'touchmove';
				b = 'touchend';
			}
			i = {
				handleEvent: function (e) {
					switch (e.type) {
						case t:
							this._start(e);
							break;
						case f:
							this._move(e);
							break;
						case b:
							this._end(e);
							break;
					}
					j(e);
				},
				_start: function (e) {
					A[O][g][z ? 'top' : 'left'] = '0';
					if (n && e.pointerType != 'touch') return;
					Re();
					var i = n ? e : e.touches[0];
					$ = { x: i.pageX, y: i.pageY, t: +new Date() };
					x = null;
					w = {};
					N[o](f, this, false);
					N[o](b, this, false);
				},
				_move: function (e) {
					if (!n && (e.touches[u] > 1 || (e.scale && e.scale !== 1))) return;
					if (n && e.pointerType != 'touch') return;
					var i = n ? e : e.touches[0];
					w[z ? 'y' : 'x'] = i.pageX - $.x;
					w[z ? 'x' : 'y'] = i.pageY - $.y;
					if (n && Math.abs(w.x) < 21) return;
					if (x === null) {
						x = !!(x || Math.abs(w.x) < Math.abs(w.y));
					}
					if (!x) {
						X(e);
					}
					A[O][g][z ? 'top' : 'left'] = w.x + 'px';
				},
				_end: function (e) {
					var i = +new Date() - $.t;
					var n = (i < 250 && Math.abs(w.x) > 20) || Math.abs(w.x) > 99;
					if (d.n && ((O == P - 1 && w.x < 0) || (!O && w.x > 0))) n = 0;
					if (x === null && d.navigateByTap && !A[O].player) {
						B(O + 1, 1);
					}
					if (x === false) {
						if (n) {
							B(O + (w.x > 0 ? -1 : 1), 1);
						} else {
							A[O][g][z ? 'top' : 'left'] = '0';
							ze();
						}
					}
					N.removeEventListener(f, this, false);
					N.removeEventListener(b, this, false);
				},
			};
			N[o](t, i, false);
		}
	};
	var T = {};
	T._sheet = e();
	var J = function (e) {
		for (var i, n, t = e[u]; t; i = parseInt(m() * t), n = e[--t], e[t] = e[i], e[i] = n);
		return e;
	};
	var K = function (e, i) {
		var n = e[u];
		while (n--) {
			if (e[n] === i) return true;
		}
		return false;
	};
	var Q = function (e, i) {
		var n = false;
		if (e[s] && typeof e[s] == 'string') n = K(e[s].split(' '), i);
		return n;
	};
	var k = function (e, i, n) {
		if (!Q(e, i)) {
			if (e[s] == '') e[s] = i;
			else if (n) e[s] = i + ' ' + e[s];
			else e[s] += ' ' + i;
		}
	};
	var _ = function (e, i) {
		if (e[s]) {
			var n = '';
			var t = e[s].split(' ');
			for (var a = 0, r = t[u]; a < r; a++) {
				if (t[a] !== i) {
					n += t[a] + ' ';
				}
			}
			e[s] = n.trim();
		}
	};
	var Z = function (e) {
		if (e[s]) e[s] = e[s].replace(/\s?sl-\w+/g, '');
	};
	var ee = function () {
		var e = this;
		if (e[s]) {
			e[s] = e[s].replace(/sl-s\w+/, 'ns-show').replace(/sl-c\w+/, '');
		}
	};
	var I = function (e) {
		e = '#' + a + e.replace('__', T.p);
		T._sheet.insertRule(e, 0);
	};
	var S = function (e, i, n, t, a) {
		var r = '@' + T.p + 'keyframes ' + e + ' {from{' + i + ';} to{' + n + ';}}';
		T._sheet.insertRule(r, 0);
		I(' ' + t + '{__animation:' + e + ' ' + a + ';}');
	};
	var ie = function () {
		S('zoom-in', 'transform:scale(1)', 'transform:scale(' + d.scale + ')', 'li.ns-show .ns-img', d.delay + C + 'ms 1 alternate none');
		te();
		I(' ul li .ns-img {background-size:cover;}');
	};
	var ne = function () {
		var e = (d.delay * 100) / (d.delay + C);
		var i = '@' + T.p + 'keyframes zoom-in {0%{__transform:scale(1.4);__animation-timing-function:cubic-bezier(.1,1.2,.02,.92);} ' + e + '%{__transform:scale(1);__animation-timing-function:ease;} 100%{__transform:scale(1.1);}}';
		i = i.replace(/__/g, T.p);
		T._sheet.insertRule(i, 0);
		I(' li.ns-show .ns-img {__animation:zoom-in ' + (d.delay + C) + 'ms 1 alternate both;}');
		te();
		I(' ul li .ns-img {background-size:cover;}');
	};
	var te = function () {
		I(' li {__transition:opacity ' + C + 'ms;}');
	};
	var ae = function () {
		if (z) {
			var e = '100%';
		} else {
			e = (screen.width / (1.5 * N[c].offsetWidth) + 0.5) * 100 + '%';
		}
		var i = C + 'ms ease both';
		if (d.transitionType != 'slide' && !z && C > 294) {
			i = '294ms ease both';
		}
		var n = T.p + 'transform:translate' + (z ? 'Y' : 'X') + '(',
			a = n + e + ')',
			r = n + '-' + e + ')';
		var o = function (e, i) {
			if (e) return i ? a : r;
			else return n + '0)';
		};
		var t = function (e, i, n, t) {
			S('sl-cl' + n, o(t, 1), r, 'li.sl-cl' + n, i);
			S('sl-cr' + n, o(t, 0), a, 'li.sl-cr' + n, i);
			S('sl-sl' + n, a, o(t, 0), 'li.sl-sl' + n, i);
			S('sl-sr' + n, r, o(t, 1), 'li.sl-sr' + n, i);
		};
		t(e, i, '', 0);
		t('100%', i, '2', 0);
		t(e, i, '3', 1);
		I(" li[class*='sl-'] {opacity:1;__transition:opacity 0ms;}");
	};
	var re = function () {
		I('.fullscreen{z-index:2147481963;top:0;left:0;bottom:0;right:0;width:100%;position:fixed;text-align:center;overflow-y:auto;}');
		I(".fullscreen:before{content:'';display:inline-block;vertical-align:middle;height:100%;}");
		I(' .fs-icon{cursor:pointer;position:absolute;z-index:99999;}');
		I('.fullscreen .fs-icon{position:fixed;top:6px;right:6px;}');
		I('.fullscreen>div{display:inline-block;vertical-align:middle;width:95%;}');
		var e = '@media only screen and (max-width:767px) {div#' + a + '.fullscreen>div{width:100%;}}';
		T._sheet.insertRule(e, 0);
	};
	var oe = function () {
		S('mcSpinner', 'transform:rotate(0deg)', 'transform:rotate(360deg)', 'li.loading::after', '.6s linear infinite');
		I(" li.loading::after{content:'';display:block;position:absolute;width:30px;height:30px;border-width:4px;border-color:rgba(255,255,255,.8);border-style:solid;border-top-color:black;border-right-color:rgba(0,0,0,.8);border-radius:50%;margin:auto;left:0;right:0;top:0;bottom:0;}");
	};
	var se = function () {
		var e = '#' + a + '-prev:after';
		var i = "content:'<';font-size:20px;font-weight:bold;color:#fff;position:absolute;left:10px;";
		T._sheet.addRule(e, i, 0);
		T._sheet.addRule(e.replace('prev', 'next'), i.replace('<', '>').replace('left', 'right'), 0);
	};
	var fe = function (e) {
		var i = P;
		if (e >= 0) return e % i;
		else return (i + (e % i)) % i;
	};
	var L = null,
		N,
		R,
		z,
		le,
		A = [],
		ce,
		ue,
		de,
		E,
		ve,
		pe,
		he,
		M = false,
		O = 0,
		P = 0,
		C;
	var me = function (e) {
		if (!e.complete) {
			return 0;
		}
		if (e.width === 0) {
			return 0;
		}
		return 1;
	};
	var ye = function (e) {
		if (e.rT) {
			N[g][G] = e.rT;
			if (d.aspectRatio != 'auto') e.rT = 0;
		}
	};
	var ge = function (e, i, n) {
		if (!R.vR && (d.aspectRatio == 'auto' || N[g][G] == '50.1234%')) {
			n.rT = (i / e) * 100 + '%';
			if (N[g][G] == '50.1234%') ye(n);
		}
	};
	var be = function (e, i) {
		if (e.lL === undefined) {
			var n = screen.width;
			var t = H(e, '*');
			if (t[u]) {
				var a = [],
					r,
					o,
					s;
				for (var f = 0; f < t[u]; f++) {
					if (Q(t[f], 'ns-img')) {
						a.push(t[f]);
					}
				}
				if (a[u]) {
					r = a[0];
				} else {
					e.lL = 0;
				}
				if (a[u] > 1) {
					for (var f = 1; f < a[u]; f++) {
						s = v(a[f], 'data-screen');
						if (s) {
							s = s.split('-');
							if (s[u] == 2) {
								if (s[1] == 'max') s[1] = 9999999;
								if (n >= s[0] && n <= s[1]) {
									r = a[f];
									break;
								}
							}
						}
					}
					for (var f = 0; f < a[u]; f++) {
						if (a[f] !== r) {
							a[f][g].display = 'none';
						}
					}
				}
				if (r) {
					e.lL = 1;
					if (r.tagName == 'A') {
						o = v(r, 'href');
						h(r, 'click', X);
					} else if (r.tagName == 'IMG') {
						o = v(r, 'src');
					} else {
						var l = r[g][W];
						if (l && l.indexOf('url(') != -1) {
							l = l.substring(4, l[u] - 1).replace(/[\'\"]/g, '');
							o = l;
						}
					}
					if (v(r, 'data-fs-image')) {
						e.nIs = [o, v(r, 'data-fs-image')];
						if (Q(R, 'fullscreen')) o = e.nIs[1];
					}
					if (o) {
						e.nI = r;
					} else {
						e.lL = 0;
					}
					var c = new Image();
					c.onload = c.onerror = function () {
						var e = this;
						if (e.mA) {
							if (e.width && e[p]) {
								if (e.mA.tagName == 'A') e.mA[g][W] = "url('" + e.src + "')";
								ge(e.naturalWidth || e.width, e.naturalHeight || e[p], e.mL);
								_(e.mL, 'loading');
							}
							if (e.is1) Te();
							y(function () {
								e = null;
							}, 20);
						}
					};
					c.src = o;
					if (me(c)) {
						_(e, 'loading');
						ge(c.naturalWidth, c.naturalHeight, e);
						if (i === 1) Te();
						if (r.tagName == 'A') r[g][W] = "url('" + o + "')";
						c = null;
					} else {
						c.is1 = i === 1;
						c.mA = r;
						c.mL = e;
						k(e, 'loading');
					}
				}
			} else {
				e.lL = 0;
			}
		}
		if (e.lL === 0 && i === 1) {
			Te();
		}
	};
	var we = function (e) {
		var i = e === 1 ? O : O - 1;
		for (var n = i; n < i + e; n++) {
			be(A[fe(n)], e);
		}
		if (e == 1) {
			T.p = Y(N);
		}
	};
	var xe = function () {
		if (L) nsVideoPlugin.call(L);
		else y(xe, 300);
	};
	var Te = function () {
		y(function () {
			B(O, 9);
		}, 500);
		h(window, 'resize', _e);
		h(r, 'visibilitychange', Se);
	};
	var ke = function (e) {
		if (L && L.playAutoVideo) {
			L.playAutoVideo(e);
		} else
			y(function () {
				ke(e);
			}, 200);
	};
	var _e = function () {
		if (typeof nsVideoPlugin == 'function') L.setIframeSize();
		if (R.vR) {
			R[g][p] = (R.vR * r[V].clientHeight) / 100 + 'px';
		}
	};
	var B = function (e, i) {
		if (A[u] == 1 && e > 0) return;
		if (d.pauseOnHover) clearTimeout(de);
		if (L && L.unloadPlayer) {
			L.unloadPlayer();
		}
		He(e, i);
	};
	var Ie = function () {
		M = !M;
		he[s] = M ? 'paused' : '';
		if (!M) B(O + 1, 0);
		return M;
	};
	var Se = function () {
		if (d.autoAdvance) {
			if (M) {
				if (L.iframe && L.iframe[c][g][l] == '2147481964') {
					M = false;
					return;
				}
				y(Ie, 2200);
			} else Ie();
		}
	};
	var Le = function (e) {
		Re();
		A[fe(O - e)][g][l] = -1;
		var i = A[O][g];
		i.transition = z ? 'top' : 'left' + ' .16s';
		i[z ? 'top' : 'left'] = -14 * e + '%';
		y(function () {
			i[z ? 'top' : 'left'] = '0%';
			y(function () {
				i.transition = '';
			}, 160);
			ze();
		}, 160);
	};
	var Ne = function () {
		var e = this.id.indexOf('-prev') == -1 ? 1 : -1;
		if (this[s] == 'disabled' && le) Le(e);
		else B(O + e, 1);
	};
	var Re = function () {
		clearTimeout(ce);
		ce = null;
		clearTimeout(ue);
	};
	var ze = function () {
		if (d.autoAdvance) {
			ce = y(function () {
				B(O + 1, 0);
			}, d.delay);
		}
	};
	function Ae(e) {
		if (!e) e = window.event;
		var i = e.keyCode;
		if (i == 37 || (z && i == 38)) B(O - 1, 1);
		if (i == 39 || (z && i == 40)) B(O + 1, 1);
	}
	var Ee = function (e) {
		var i = this;
		N = e;
		Me();
		if (d.pauseOnHover && d.autoAdvance) {
			N.onmouseover = function () {
				clearTimeout(de);
				Re();
			};
			N.onmouseout = function () {
				if (i.iframe && i.iframe[c][g][l] == '2147481964') return;
				de = y(function () {
					B(O + 1, 1);
				}, 2e3);
			};
		}
		if (d.transitionType != 'slide') N[g].overflow = 'hidden';
		i.setSizes();
		i.initSlides();
		if (typeof nsVideoPlugin == 'function') xe();
		if (P > 1) q();
		i.addNavs();
		we(1);
		if (T._sheet) {
			var n = r.all && !atob;
			if (T._sheet.insertRule && !n) {
				if (d.transitionType == 'fade') te();
				else if (d.transitionType == 'zoom') ne();
				else if (d.transitionType == 'kb') ie();
				if (le) ae();
				if (t && t.indexOf('ointer') != -1) I(' UL {-ms-touch-action:pan-' + (z ? 'x' : 'y') + ';touch-action:pan-' + (z ? 'x' : 'y') + ';}');
				re();
				oe();
			} else {
				if (r.all && !r[o]) {
					se();
					T._sheet.addRule('div.fs-icon', 'display:none!important;', 0);
					T._sheet.addRule('#' + a + ' li', 'visibility:hidden;', 0);
					T._sheet.addRule('#' + a + " li[class*='sl-s']", 'visibility:visible;', 0);
					T._sheet.addRule('#' + a + " li[class*='ns-show']", 'visibility:visible;', 0);
				} else {
					re();
					I(" li[class*='sl-s'] {opacity:1;}");
				}
			}
		}
		if ((d.transitionType == 'zoom' || d.transitionType == 'kb') && A[0].nI) Pe(A[0].nI, 0, A[0].dL);
		k(A[0], 'ns-show sl-0');
		if (d.keyboardNav && P > 1) {
			h(r, 'keydown', Ae);
		}
	};
	var Me = function () {
		d.c = d['transitionType'];
		d.d = d['autoAdvance'];
		d.e = d['delay'];
		d.g = d['aspectRatio'];
		z = d.transitionType.indexOf('verti') != -1;
		if (d.transitionType.indexOf('kenburns') != -1) {
			var e = d.transitionType.split(' ');
			d.transitionType = 'kb';
			d.scale = 1.2;
			if (e[u] > 1) d.scale = parseFloat(e[1]);
		}
		if (d.pauseOnHover) d.navigateByTap = 0;
		if (typeof d.m == 'undefined') {
			d.m = 1;
		}
		if (typeof d.n == 'undefined') {
			d.n = 1;
		}
		le = d.transitionType == 'slide' || z || d.m;
		if (d.transitionType == 'none') {
			d.transitionType = 'fade';
			d.transitionSpeed = 0;
		}
		var i = d.delay;
		if (i === 'default') {
			switch (d.transitionType) {
				case 'kb':
				case 'zoom':
					i = 6e3;
					break;
				default:
					i = 3500;
					break;
			}
		}
		C = d.transitionSpeed;
		if (C === 'default') {
			switch (d.transitionType) {
				case 'kb':
				case 'zoom':
					C = 1500;
					break;
				case 'fade':
					C = 2e3;
					break;
				default:
					C = 300;
					break;
			}
		}
		i = i * 1;
		C = C * 1;
		if (C > i) i = C;
		d.delay = i;
	};
	var Oe = function (e, i) {
		if (!e || e == 'default') e = i;
		return e;
	};
	var Pe = function (e, i, n) {
		var t = m();
		var a = m();
		var r = m();
		var o = m();
		var s = t < 0.5 ? 'alternate' : 'alternate-reverse';
		if (a < 0.3) {
			var f = 'left';
		} else if (a < 0.6) {
			f = 'center';
		} else {
			f = 'right';
		}
		if (r < 0.45) {
			var l = 'top';
		} else if (r < 0.55) {
			l = 'center';
		} else {
			l = 'bottom';
		}
		if (o < 0.2) {
			var c = 'linear';
		} else {
			c = o < 0.6 ? 'cubic-bezier(.94,.04,.94,.49)' : 'cubic-bezier(.93,.2,.87,.52)';
		}
		var u = f + ' ' + l;
		e[g].WebkitTransformOrigin = e[g].transformOrigin = u;
		if (d.transitionType == 'kb') {
			e[g].WebkitAnimationDirection = e[g].animationDirection = s;
			e[g].WebkitAnimationTimingFunction = e[g].animationTimingFunction = c;
		}
	};
	var Ce = function (e) {
		if (pe) {
			ve.innerHTML = pe.innerHTML = '<div>' + (e + 1) + ' &#8725; ' + P + '</div>';
			ve[s] = e ? '' : 'disabled';
			pe[s] = e == P - 1 ? 'disabled' : '';
			if (!d.n) ve[s] = pe[s] = '';
			if (E[u]) {
				var i = E[u];
				while (i--) {
					E[i][s] = '';
				}
				E[e][s] = 'active';
			}
		}
	};
	var Be = function (e, i, n, t) {
		if ((t && i < n) || (!t && i > n))
			y(function () {
				A[i][g][l] = 1;
				k(A[i], 'ns-show');
				k(A[i], 'sl-c' + (t ? 'l3' : 'r3'));
				Be(e, i + (t ? 1 : -1), n, t);
			}, e);
	};
	var De = function (e, i, a, r, o) {
		var n = (200 * (e - 1)) / e;
		y(function () {
			A[r][g][l] = 1;
			k(A[r], 'ns-show');
			k(A[r], 'sl-s' + (o ? 'l' : 'r') + i);
		}, 200);
		ue = y(function () {
			var e = o ? a : r + 1,
				i = o ? r : a + 1;
			for (var n = e; n < i; n++) {
				var t = A[n];
				Z(t);
				_(t, 'ns-show');
				t[g][l] = -1;
			}
		}, C);
	};
	var He = function (e, i) {
		e = fe(e);
		if (!i && (M || e == O)) {
			return;
		}
		Re();
		A[e][g][z ? 'top' : 'left'] = '0';
		for (var n = 0, t = P; n < t; n++) {
			A[n][g][l] = n === e ? 1 : n === O ? 0 : -1;
			if (n != e) {
				if (n == O && (d.transitionType == 'zoom' || d.transitionType == 'kb')) {
					var a = n;
					y(function () {
						_(A[a], 'ns-show');
					}, C);
				} else _(A[n], 'ns-show');
			}
			if (le) {
				Z(A[n]);
			}
		}
		if (i == 9) {
			_(A[0], 'sl-0');
		} else {
			if (d.transitionType == 'slide' || z || (d.m && i)) {
				if (!i) k(A[e], 'ns-show');
				var r = !z && R.offsetWidth == N[c].offsetWidth ? '2' : '';
				var o = e - O;
				if (!d.rewind) {
					if (!e && O == P - 1) o = 1;
					if (!O && e != 1 && e == P - 1) o = -1;
				}
				if (o == 1) {
					k(A[O], 'sl-cl' + r);
					k(A[e], 'sl-sl' + r);
				} else if (o == -1) {
					k(A[O], 'sl-cr' + r);
					k(A[e], 'sl-sr' + r);
				} else if (o > 1) {
					k(A[O], 'sl-cl' + r);
					Be(200 / o, O + 1, e, 1);
					De(o, r, O + 1, e, 1);
				} else if (o < -1) {
					k(A[O], 'sl-cr' + r);
					A[e][g][l] = -1;
					Be(200 / -o, O - 1, e, 0);
					De(-o, r, O - 1, e, 0);
				}
			} else {
				k(A[e], 'ns-show');
				if ((d.transitionType == 'zoom' || d.transitionType == 'kb') && A[e].nI && T._sheet.insertRule) Pe(A[e].nI, e, A[e].dL);
			}
		}
		Ce(e);
		var s = O;
		O = e;
		we(4);
		if (!R.vR) ye(A[e]);
		if (d.autoAdvance) {
			var f = Math.abs(o) > 1 ? 200 : 0;
			ce = y(function () {
				He(e + 1, 0);
			}, A[e].dL + f);
		}
		if (A[e].player) ke(A[e]);
		if (d.before) d.before(s, e, i == 9 ? false : i);
	};
	Ee.prototype = {
		setLIS: function () {
			var e = N.children;
			var i;
			P = e[u];
			for (var n = 0, t = e[u]; n < t; n++) {
				A[n] = e[n];
				A[n].ix = n;
				i = v(A[n], 'data-delay');
				A[n].dL = i ? parseInt(i) : d.delay;
			}
		},
		initSlides: function () {
			F(N);
			this.setLIS();
			var e = 0;
			if (d.shuffle) {
				var i = J(A);
				for (var n = 0, t = i[u]; n < t; n++) {
					N.appendChild(i[n]);
				}
				e = 1;
			} else if (d.startSlideIndex) {
				var a = d.startSlideIndex % A[u];
				for (var n = 0; n < a; n++) {
					N.appendChild(A[n]);
				}
				e = 1;
			}
			if (e) this.setLIS();
			if (d.transitionType != 'slide' && !z && d.m) {
				var r = P;
				while (r--) {
					h(A[r], 'animationend', ee);
				}
			}
		},
		setSizes: function () {
			if (d.aspectRatio.indexOf(':') != -1) {
				var e = d.aspectRatio.split(':');
				if (e[1].indexOf('%') != -1) {
					R.vR = parseInt(e[1]);
					R[g][p] = (R.vR * r[V].clientHeight) / 100 + 'px';
					N[g][p] = N[c][g][p] = '100%';
					return;
				}
				var i = e[1] / e[0];
				N[g][G] = i * 100 + '%';
			} else N[g][G] = '50.1234%';
			N[g][p] = '0';
		},
		addNav: function (e, i) {
			var n = a + e;
			var t = r.getElementById(n);
			if (!t) {
				t = r.createElement('div');
				t.id = n;
				t = N[c].appendChild(t);
			}
			if (e != '-pager') {
				t.onclick = i;
				if (U) {
					t[o](
						'touchstart',
						function (e) {
							e.preventDefault();
							e.target.click();
							j(e);
						},
						false
					);
				}
			}
			return t;
		},
		addNavs: function () {
			if (P > 1) {
				var e = this.addNav('-pager', 0);
				if (!D(e)[u]) {
					var i = [];
					for (var n = 0; n < P; n++) {
						i.push('<a rel="' + n + '">' + (n + 1) + '</a>');
					}
					e.innerHTML = i.join('');
				}
				E = D(e);
				for (var n = 0; n < E[u]; n++) {
					if (n == O) E[n][s] = 'active';
					E[n].onclick = function () {
						var e = parseInt(v(this, 'rel'));
						if (e != O) {
							B(e, 1);
						}
					};
				}
				ve = this.addNav('-prev', Ne);
				pe = this.addNav('-next', Ne);
				he = this.addNav('-pause-play', Ie);
			}
			var t = R.getElementsByClassName('fs-icon') || [];
			if (t[u]) {
				t = t[0];
				h(t, 'click', function () {
					var e = Q(R, 'fullscreen');
					if (e) {
						_(R, 'fullscreen');
						r[V][g].overflow = 'auto';
					} else {
						k(R, 'fullscreen');
						r[V][g].overflow = 'hidden';
					}
					if (typeof fsIconClick == 'function') fsIconClick(e, R);
					e = !e;
					var i;
					for (var n = 0; n < A[u]; n++) {
						i = A[n];
						if (i.nIs) {
							if (i.nI.tagName == 'IMG') {
								i.nI.src = i.nIs[e ? 1 : 0];
							} else i.nI[g][W] = "url('" + i.nIs[e ? 1 : 0] + "')";
						}
					}
				});
				h(r, 'keydown', function (e) {
					if (e.keyCode == 27 && Q(R, 'fullscreen')) t.click();
				});
			}
		},
		sliderId: a,
		stop: Re,
		getLis: function () {
			return A;
		},
		getIndex: function () {
			return O;
		},
		next: function () {
			if (d.autoAdvance) B(O + 1, 0);
		},
	};
	var Ve = function () {
		R = r.getElementById(a);
		if (R) {
			var e = H(R, 'ul');
			if (e[u]) {
				L = new Ee(e[0]);
			}
		}
	};
	var We = function (e) {
		var i = 0;
		function n() {
			if (i) return;
			i = 1;
			y(e, 4);
		}
		if (r[o]) {
			r[o]('DOMContentLoaded', n, false);
		} else h(window, 'load', n);
	};
	if (!d.initSliderByCallingInitFunc) {
		if (r.getElementById(a)) Ve();
		else We(Ve);
	}
	return {
		displaySlide: function (e) {
			if (A[u]) {
				if (typeof e == 'number') var i = e;
				else i = e.ix;
				B(i, 0);
			}
		},
		next: function () {
			B(O + 1, 1);
		},
		prev: function () {
			B(O - 1, 1);
		},
		toggle: Ie,
		getPos: function () {
			return O;
		},
		getSlides: function () {
			return A;
		},
		playVideo: function (e) {
			if (typeof e == 'number') e = A[e];
			if (e.player) {
				B(e.ix, 0);
				L.playVideo(e.player);
			}
		},
		init: function (e) {
			if (!L) Ve();
			if (typeof e != 'undefined') this.displaySlide(e);
		},
	};
}
