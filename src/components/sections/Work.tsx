import { featuredWorks, experimentWorks } from "@/data/works";
import Image from "next/image";

function isPlaceholder(src: string) {
    return src.startsWith("TODO:");
}

export function Work() {
    return (
        <div id="work" className="section-work flat-spacing">
            <div className="sect-tag text-caption fw-medium">
                <i className="icon icon-high-light" />
                Selected Work
            </div>
            <h4 className="s-title letter-space--2 text-black-72 split-text effect-blur-fade">
                Products, platforms, and technical projects I&apos;ve built across{" "}
                <br className="d-none d-lg-block" /> software engineering and product development
            </h4>

            <div className="work-list element-sticky">
                {featuredWorks.map((w, i) => (
                    <div className="sticky-item" key={w.slug}>
                        <div className="wg-work">
                            <div className="work-image">
                                {isPlaceholder(w.image) ? (
                                    <div className="work-image-placeholder">
                                        <span className="text-body-3 text-black-56 fw-medium">
                                            Real project screenshot coming soon
                                        </span>
                                    </div>
                                ) : (
                                    <Image
                                        width={700}
                                        height={427}
                                        src={w.image}
                                        alt={w.title}
                                        style={{ objectFit: "cover", width: "100%", height: "100%" }}
                                    />
                                )}
                            </div>
                            <div className="wrap">
                                <div className="work-content">
                                    <div className="w-image">
                                        {isPlaceholder(w.image) ? (
                                            <div className="work-image-placeholder w-image-aside">
                                                <span className="text-body-3 text-black-56 fw-medium">
                                                    {w.title} — screenshot coming soon
                                                </span>
                                            </div>
                                        ) : (
                                            <Image
                                                width={468}
                                                height={856}
                                                src={w.image}
                                                alt={w.title}
                                                style={{ objectFit: "cover", width: "100%", height: "100%" }}
                                            />
                                        )}
                                    </div>
                                    <div className="content">
                                        <div className="content-top">
                                            <p className="w-category text-body-3 text-black-56">
                                                {w.category}
                                            </p>
                                            <h4 className="w-title letter-space--2 text-black-72">
                                                {w.title}
                                            </h4>
                                            <p className="w-desc text-black-56 text-body-3">
                                                {w.shortDescription}
                                            </p>
                                            <div className="w-highlight">
                                                <div className="box-high">
                                                    <p className="text-body-3 text-black-56">
                                                        Year
                                                    </p>
                                                    <p className="text-body-1 text-black-72">
                                                        {w.year}
                                                    </p>
                                                </div>
                                                <div className="box-high">
                                                    <p className="text-body-3 text-black-56">
                                                        Role
                                                    </p>
                                                    <p className="text-body-1 text-black-72">
                                                        {w.role}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="w-tag-list">
                                                {w.tags.map((tag) => (
                                                    <div
                                                        className="tag"
                                                        key={tag}
                                                    >
                                                        <span className="text-body-3 fw-medium text-black-72">
                                                            {tag}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="content-bottom">
                                            <div className="br-line" />
                                            <div className="group-action">
                                                {w.githubUrl && (
                                                    <a
                                                        href={w.githubUrl}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="tf-btn-action style-black"
                                                    >
                                                        <span className="ic-wrap">
                                                            <i className="icon icon-arrow-right-top" />
                                                        </span>
                                                        <span className="text text-body-3 letter-space--05 fw-medium">
                                                            GitHub
                                                        </span>
                                                        <span className="ic-wrap">
                                                            <i className="icon icon-arrow-right-top" />
                                                        </span>
                                                    </a>
                                                )}
                                                {w.liveUrl && (
                                                    <a
                                                        href={w.liveUrl}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="tf-btn-action style-black"
                                                    >
                                                        <span className="text text-body-3 letter-space--05 fw-medium">
                                                            Live Demo
                                                        </span>
                                                    </a>
                                                )}
                                                <p className="text-black-40">
                                                    <span className="text-black-72">
                                                        {String(i + 1).padStart(2, "0")}
                                                    </span>{" "}
                                                    /{" "}
                                                    {String(featuredWorks.length).padStart(2, "0")}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {experimentWorks.length > 0 && (
                <div className="work-experiments">
                    <h5 className="s-subtitle letter-space--2 text-black-72">
                        More Experiments
                    </h5>
                    <p className="text-body-3 text-black-56">
                        Smaller technical projects, prototypes, and explorations.
                    </p>
                    <ul className="experiment-list">
                        {experimentWorks.map((w) => (
                            <li className="experiment-item" key={w.slug}>
                                <div className="experiment-info">
                                    <h6 className="text-body-1 fw-medium text-black-72">
                                        {w.title}
                                    </h6>
                                    <p className="text-body-3 text-black-56">
                                        {w.shortDescription}
                                    </p>
                                    <div className="experiment-tags">
                                        {w.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="skill-tag text-body-3 fw-medium text-black-72"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                {w.githubUrl && (
                                    <a
                                        href={w.githubUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="experiment-link link text-body-3"
                                    >
                                        GitHub
                                    </a>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}
