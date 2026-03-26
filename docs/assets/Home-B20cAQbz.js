import {
    d as I,
    r as i,
    o as u,
    c as d,
    a as n,
    w as a,
    F as g,
    b as y,
    e,
    t as l,
    f as v,
    n as A,
    _ as B,
    g as M,
    h as W,
    i as R,
    j as D,
    k as q,
    l as z,
    u as V,
    m as H,
    p as J,
    q as Y,
    s as G,
    v as O,
    x as P,
    y as Z
} from "./index-CdB9IcLd.js";
import {
    c as K
} from "./courses-DAzH3b2a.js";
import {
    e as Q
} from "./events-KLAAle5V.js";
const X = {
        class: "hero-banner"
    },
    ee = {
        class: "container"
    },
    te = {
        class: "slide-text"
    },
    se = I({
        __name: "HeroBanner",
        setup(C) {
            const m = [{
                title: "Welcome to America Clinton Open University",
                description: "We are committed to providing quality education and learning environment for students",
                buttonText: "Learn More",
                link: "/about",
                image: new URL("/assets/slide1-BPBvvnrp.jpg",
                    import.meta.url).href
            }, {
                title: "Explore Your Future",
                description: "Rich course selection with professional faculty",
                buttonText: "Browse Courses",
                link: "/courses",
                image: new URL("/assets/slide2-CuzrMxYb.jpg",
                    import.meta.url).href
            }, {
                title: "Join Our Learning Community",
                description: "Learn and grow with students from around the world",
                buttonText: "Apply Now",
                link: "/contact",
                image: new URL("/assets/slide3-CkNZr0d8.jpg",
                    import.meta.url).href
            }];
            return (b, r) => {
                const w = i("el-button"),
                    _ = i("el-carousel-item"),
                    f = i("el-carousel");
                return u(), d("section", X, [n(f, {
                    height: "600px",
                    interval: 5e3,
                    arrow: "always"
                }, {
                    default: a(() => [(u(), d(g, null, y(m, (p, h) => n(_, {
                        key: h
                    }, {
                        default: a(() => [e("div", {
                            class: "slide-content",
                            style: A({
                                backgroundImage: `url(${p.image})`
                            })
                        }, [e("div", ee, [e("div", te, [e("h1", null, l(p.title), 1), e("p", null, l(p.description), 1), n(w, {
                            type: "primary",
                            size: "large",
                            onClick: o => b.$router.push(p.link)
                        }, {
                            default: a(() => [v(l(p.buttonText), 1)]),
                            _: 2
                        }, 1032, ["onClick"])])])], 4)]),
                        _: 2
                    }, 1024)), 64))]),
                    _: 1
                })])
            }
        }
    }),
    ne = B(se, [
        ["__scopeId", "data-v-0065476c"]
    ]),
    ae = 1e3 / 60,
    le = I({
        __name: "CountUp",
        props: {
            startVal: {
                type: Number,
                default: 0
            },
            endVal: {
                type: Number,
                required: !0
            },
            duration: {
                type: Number,
                default: 2
            },
            decimals: {
                type: Number,
                default: 0
            },
            autoplay: {
                type: Boolean,
                default: !0
            }
        },
        emits: ["end"],
        setup(C, {
            expose: m,
            emit: b
        }) {
            const r = C,
                w = b,
                _ = M(r.startVal),
                f = Math.round(r.duration * 60),
                p = (o, t, c, k) => c * (-Math.pow(2, -10 * o / k) + 1) * 1024 / 1023 + t,
                h = () => {
                    let o = 0;
                    (r.endVal - r.startVal) / f;
                    const t = setInterval(() => {
                        o++;
                        const c = p(o, r.startVal, r.endVal - r.startVal, f);
                        _.value = Number(c.toFixed(r.decimals)), o === f && (clearInterval(t), _.value = r.endVal, w("end"))
                    }, ae)
                };
            return W(() => {
                r.autoplay && h()
            }), m({
                animate: h
            }), (o, t) => (u(), d("span", null, l(_.value), 1))
        }
    }),
    oe = {
        class: "home-page"
    },
    ie = {
        class: "about-history-section"
    },
    re = {
        class: "container"
    },
    ue = {
        class: "img-with-bg"
    },
    ce = ["src"],
    de = {
        class: "about-content"
    },
    pe = {
        class: "feature-tabs"
    },
    me = {
        class: "stats-section"
    },
    _e = {
        class: "container"
    },
    fe = {
        class: "stat-card"
    },
    ve = {
        class: "featured-courses"
    },
    he = {
        class: "container"
    },
    ge = {
        class: "course-image"
    },
    ye = ["src", "alt"],
    be = {
        class: "course-content"
    },
    we = {
        class: "course-header"
    },
    ke = {
        class: "course-description"
    },
    xe = {
        class: "course-meta"
    },
    Ce = {
        class: "text-center mt-4"
    },
    Le = {
        class: "testimonials-section"
    },
    Ue = {
        class: "container"
    },
    Re = {
        class: "testimonial-card"
    },
    De = {
        class: "testimonial-avatar"
    },
    Ve = ["src", "alt"],
    Ie = {
        class: "testimonial-content"
    },
    je = {
        class: "events-section"
    },
    Be = {
        class: "container"
    },
    Me = {
        class: "event-card"
    },
    $e = {
        class: "event-image"
    },
    Te = ["src", "alt"],
    Fe = {
        class: "event-content"
    },
    Ne = {
        class: "event-header"
    },
    Ee = {
        class: "event-description"
    },
    Se = {
        class: "event-meta"
    },
    Ae = {
        class: "gallery-section"
    },
    We = {
        class: "container-fluid"
    },
    qe = {
        class: "gallery-item"
    },
    ze = I({
        __name: "Home",
        setup(C) {
            const m = M({}),
                b = o => {
                    m.value[o] && (m.value[o].style.opacity = "1")
                },
                r = R(() => new URL("/assets/Welcome-D75-VGLr.jpg",
                    import.meta.url).href),
                w = [{
                    icon: G,
                    value: "10000",
                    suffix: "+",
                    title: "Enrolled Students"
                }, {
                    icon: O,
                    value: "200",
                    suffix: "+",
                    title: "Faculty Members"
                }, {
                    icon: P,
                    value: "98",
                    suffix: "%",
                    title: "Employment Rate"
                }, {
                    icon: Z,
                    value: "50",
                    suffix: "+",
                    title: "Partner Institutions"
                }],
                _ = [{
                    id: 1,
                    name: "John Doe",
                    title: "Class of 2023",
                    content: "My experience at America Clinton Open University has been incredibly rewarding. The professors are knowledgeable and supportive, and the campus is beautiful.",
                    avatar: new URL("/assets/student1-B1RQTiCa.jpg",
                        import.meta.url).href
                }, {
                    id: 2,
                    name: "Jane Smith",
                    title: "Current Student",
                    content: "I have had the opportunity to engage in various extracurricular activities and research projects, which have helped me develop valuable skills and networks.",
                    avatar: new URL("/assets/student2-BWfISygK.jpg",
                        import.meta.url).href
                }, {
                    id: 3,
                    name: "Bob Johnson",
                    title: "International Student",
                    content: "The university provides excellent support for international students, and I have been able to adapt quickly to the new environment.",
                    avatar: new URL("/assets/student3-C3tL52_d.jpg",
                        import.meta.url).href
                }],
                f = R(() => [...Q].sort(() => .5 - Math.random()).slice(0, 3).sort((t, c) => new Date(c.startDate).getTime() - new Date(t.startDate).getTime()).map(t => ({
                    id: t.id,
                    title: t.title,
                    description: t.description,
                    date: t.startDate,
                    location: t.location,
                    image: new URL(t.coverImage,
                        import.meta.url).href
                }))),
                p = [{
                    id: 1,
                    url: new URL("/assets/campus1-Dz3K0fL-.jpg",
                        import.meta.url).href,
                    title: "Campus Scenery"
                }, {
                    id: 2,
                    url: new URL("/assets/campus2-GH6Z8TMY.jpg",
                        import.meta.url).href,
                    title: "Library"
                }, {
                    id: 3,
                    url: new URL("/assets/campus3-BJRGOINg.jpg",
                        import.meta.url).href,
                    title: "Laboratory"
                }, {
                    id: 4,
                    url: new URL("/assets/campus4-DUn_Dga4.jpg",
                        import.meta.url).href,
                    title: "Sports Field"
                }, {
                    id: 5,
                    url: new URL("/assets/campus5-C__-uQTY.jpg",
                        import.meta.url).href,
                    title: "Student Activities"
                }, {
                    id: 6,
                    url: new URL("/assets/campus6-DuMrYUIZ.jpg",
                        import.meta.url).href,
                    title: "Teaching Building"
                }],
                h = R(() => [...K].sort(() => .5 - Math.random()).slice(0, 3));
            return (o, t) => {
                const c = i("el-col"),
                    k = i("el-tab-pane"),
                    $ = i("el-tabs"),
                    x = i("el-row"),
                    T = i("el-tag"),
                    L = i("el-icon"),
                    j = i("el-button"),
                    F = i("el-card"),
                    N = i("el-carousel-item"),
                    E = i("el-carousel"),
                    S = i("el-image");
                return u(), d("div", oe, [n(ne), e("section", ie, [e("div", re, [n(x, {
                    gutter: 40,
                    align: "middle"
                }, {
                    default: a(() => [n(c, {
                        span: 12
                    }, {
                        default: a(() => [e("div", ue, [t[1] || (t[1] = e("div", {
                            class: "bg-pattern"
                        }, null, -1)), e("img", {
                            src: r.value,
                            alt: "Welcome to America Clinton Open University"
                        }, null, 8, ce)])]),
                        _: 1
                    }), n(c, {
                        span: 12
                    }, {
                        default: a(() => [e("div", de, [t[5] || (t[5] = e("h2", null, "Welcome to America Clinton Open University", -1)), t[6] || (t[6] = e("p", null, "America Clinton Open University is a higher education institution dedicated to providing students with quality education and comprehensive development opportunities. Our mission is to cultivate future leaders with a global perspective, innovative thinking, and professional skills.", -1)), e("div", pe, [n($, null, {
                            default: a(() => [n(k, {
                                label: "Mission"
                            }, {
                                default: a(() => t[2] || (t[2] = [e("p", null, "Cultivate leaders with a global perspective and innovative thinking", -1)])),
                                _: 1
                            }), n(k, {
                                label: "Vision"
                            }, {
                                default: a(() => t[3] || (t[3] = [e("p", null, "Become an internationally renowned higher education institution", -1)])),
                                _: 1
                            }), n(k, {
                                label: "Values"
                            }, {
                                default: a(() => t[4] || (t[4] = [e("p", null, "Innovation, Excellence, Integrity, Inclusion", -1)])),
                                _: 1
                            })]),
                            _: 1
                        })])])]),
                        _: 1
                    })]),
                    _: 1
                })])]), e("section", me, [t[7] || (t[7] = e("div", {
                    class: "overlay-bg"
                }, null, -1)), e("div", _e, [n(x, {
                    gutter: 30
                }, {
                    default: a(() => [(u(), d(g, null, y(w, s => n(c, {
                        key: s.title,
                        span: 6
                    }, {
                        default: a(() => [e("div", fe, [(u(), D(q(s.icon), {
                            class: "el-icon background-icon"
                        })), e("h3", null, [n(le, {
                            "end-val": parseFloat(s.value.replace(/[^0-9.]/g, "")),
                            duration: 2.5,
                            autoplay: !0,
                            onEnd: U => b(s.title)
                        }, null, 8, ["end-val", "onEnd"]), s.suffix ? (u(), d("span", {
                            key: 0,
                            ref_for: !0,
                            ref: U => m.value[s.title] = U,
                            class: "suffix"
                        }, l(s.suffix), 513)) : z("", !0)]), e("p", null, l(s.title), 1)])]),
                        _: 2
                    }, 1024)), 64))]),
                    _: 1
                })])]), e("section", ve, [e("div", he, [t[10] || (t[10] = e("div", {
                    class: "section-header"
                }, [e("h2", null, "Featured Courses"), e("p", null, "Explore our popular courses and start your learning journey")], -1)), n(x, {
                    gutter: 30
                }, {
                    default: a(() => [(u(!0), d(g, null, y(h.value, s => (u(), D(c, {
                        key: s.id,
                        xs: 24,
                        sm: 24,
                        md: 8
                    }, {
                        default: a(() => [n(F, {
                            class: "course-card",
                            "body-style": {
                                padding: "0px"
                            }
                        }, {
                            default: a(() => [e("div", ge, [e("img", {
                                src: s.image,
                                alt: s.title
                            }, null, 8, ye)]), e("div", be, [e("div", we, [n(T, {
                                size: "small",
                                type: s.level === "Master" ? "danger" : s.level === "PhD" ? "warning" : "success"
                            }, {
                                default: a(() => [v(l(s.level), 1)]),
                                _: 2
                            }, 1032, ["type"]), e("h3", null, l(s.title), 1)]), e("div", ke, [e("p", null, l(s.description), 1)]), e("div", xe, [e("span", null, [n(L, null, {
                                default: a(() => [n(V(H))]),
                                _: 1
                            }), v(" " + l(s.duration), 1)]), n(j, {
                                type: "primary",
                                text: "",
                                onClick: U => o.$router.push(`/course/${s.id}`)
                            }, {
                                default: a(() => t[8] || (t[8] = [v(" Learn More ")])),
                                _: 2
                            }, 1032, ["onClick"])])])]),
                            _: 2
                        }, 1024)]),
                        _: 2
                    }, 1024))), 128))]),
                    _: 1
                }), e("div", Ce, [n(j, {
                    type: "primary",
                    onClick: t[0] || (t[0] = s => o.$router.push("/courses"))
                }, {
                    default: a(() => t[9] || (t[9] = [v(" View All Courses ")])),
                    _: 1
                })])])]), e("section", Le, [e("div", Ue, [t[11] || (t[11] = e("div", {
                    class: "section-title"
                }, [e("h2", null, "Student Feedback")], -1)), n(E, {
                    interval: 5e3,
                    type: "card"
                }, {
                    default: a(() => [(u(), d(g, null, y(_, s => n(N, {
                        key: s.id
                    }, {
                        default: a(() => [e("div", Re, [e("div", De, [e("img", {
                            src: s.avatar,
                            alt: s.name
                        }, null, 8, Ve)]), e("div", Ie, [e("p", null, l(s.content), 1), e("h4", null, l(s.name), 1), e("span", null, l(s.title), 1)])])]),
                        _: 2
                    }, 1024)), 64))]),
                    _: 1
                })])]), e("section", je, [e("div", Be, [t[12] || (t[12] = e("div", {
                    class: "section-title"
                }, [e("h2", null, "Academic Events")], -1)), n(x, {
                    gutter: 30
                }, {
                    default: a(() => [(u(!0), d(g, null, y(f.value, s => (u(), D(c, {
                        key: s.id,
                        xs: 24,
                        sm: 24,
                        md: 8
                    }, {
                        default: a(() => [e("div", Me, [e("div", $e, [e("img", {
                            src: s.image,
                            alt: s.title
                        }, null, 8, Te)]), e("div", Fe, [e("div", Ne, [e("h3", null, l(s.title), 1)]), e("div", Ee, [e("p", null, l(s.description), 1)]), e("div", Se, [e("span", null, [n(L, null, {
                            default: a(() => [n(V(J))]),
                            _: 1
                        }), v(l(s.date), 1)]), e("span", null, [n(L, null, {
                            default: a(() => [n(V(Y))]),
                            _: 1
                        }), v(l(s.location), 1)])])])])]),
                        _: 2
                    }, 1024))), 128))]),
                    _: 1
                })])]), e("section", Ae, [e("div", We, [t[13] || (t[13] = e("div", {
                    class: "section-title"
                }, [e("h2", null, "Campus Life")], -1)), n(x, {
                    gutter: 10
                }, {
                    default: a(() => [(u(), d(g, null, y(p, s => n(c, {
                        key: s.id,
                        span: 4
                    }, {
                        default: a(() => [e("div", qe, [n(S, {
                            src: s.url,
                            alt: s.title,
                            "preview-src-list": [s.url],
                            fit: "cover"
                        }, null, 8, ["src", "alt", "preview-src-list"])])]),
                        _: 2
                    }, 1024)), 64))]),
                    _: 1
                })])])])
            }
        }
    }),
    Ge = B(ze, [
        ["__scopeId", "data-v-2d3884c3"]
    ]);
export {
    Ge as
    default
};