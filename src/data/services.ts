export type Service = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  images: string[];
  expanded: boolean,
};

export const services: Service[] = [
  {
    id: "service-1",
    title: "Software Engineering",
    description:
      "Building modern web applications, digital platforms, APIs, and reliable software systems that are scalable, maintainable, and well-engineered.",
    tags: ["Web Applications", "APIs", "Reliable Systems"],
    images: ["/assets/images/landing/demo/Free UML Diagram Tool with Free Templates - EdrawMax.jpeg", "/assets/images/landing/demo/UML Use Case  Diagram.jpeg"],
    expanded: true,
  },
  {
    id: "service-2",
    title: "Product Design",
    description:
      "Taking products from concepts and requirements through implementation, testing, iteration, and deployment to practical, useful outcomes.",
    tags: ["Concept to Production", "Testing", "Iteration"],
    images: ["/assets/images/landing/demo/component.jpeg", "/assets/images/landing/demo/UX Deliverables.jpeg"],
    expanded: false,
  },
  {
    id: "service-3",
    title: "UI/UX Design",
    description:
      "Designing intuitive interfaces and user experiences that make digital products easier and more effective to use.",
    tags: ["Interfaces", "User Experience", "Usability"],
    images: ["/assets/images/landing/demo/ventas.png", "/assets/images/landing/demo/App.png"],
    expanded: false,
  },
  {
    id: "service-4",
    title: "Technical Strategy",
    description:
      "Translating product requirements into practical technical direction, architecture, development plans, and execution.",
    tags: ["Architecture", "Technical Direction", "Planning"],
    images: ["/assets/images/landing/demo/django.jpeg", "/assets/images/landing/demo/node.jpeg"],
    expanded: false,
  },
];
