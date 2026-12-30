type IconDef = {
  bg: string;
  fg: string;
  label: string;
};

const icons: Record<string, IconDef> = {
  javascript: { bg: "#F7DF1E", fg: "#1D2B3A", label: "JS" },
  ".net": { bg: "#512BD4", fg: "#FFFFFF", label: ".NET" },
  "c#": { bg: "#9B4F96", fg: "#FFFFFF", label: "C#" },
  java: { bg: "#E76F00", fg: "#FFFFFF", label: "JV" },
  python: { bg: "#3776AB", fg: "#FFD43B", label: "PY" },
  c: { bg: "#00599C", fg: "#FFFFFF", label: "C" },
  "asp.net core": { bg: "#512BD4", fg: "#FFFFFF", label: "ASP" },
  "asp.net web api": { bg: "#512BD4", fg: "#FFFFFF", label: "API" },
  ".net web forms": { bg: "#512BD4", fg: "#FFFFFF", label: "NET" },
  mssql: { bg: "#CC2927", fg: "#FFFFFF", label: "SQL" },
  ssms: { bg: "#A4262C", fg: "#FFFFFF", label: "SSMS" },
  mysql: { bg: "#00758F", fg: "#FFFFFF", label: "MY" },
  github: { bg: "#24292F", fg: "#FFFFFF", label: "GH" },
  aws: { bg: "#FF9900", fg: "#232F3E", label: "AWS" },
  linux: { bg: "#FCC624", fg: "#1D2B3A", label: "LX" },
  oop: { bg: "#1D3C5C", fg: "#FFFFFF", label: "OOP" },
  solid: { bg: "#1D3C5C", fg: "#FFFFFF", label: "SOL" },
  rest: { bg: "#1D3C5C", fg: "#FFFFFF", label: "REST" },
  http: { bg: "#1D3C5C", fg: "#FFFFFF", label: "HTTP" },
  json: { bg: "#1D3C5C", fg: "#FFFFFF", label: "JSON" },
  "api integration": { bg: "#1D3C5C", fg: "#FFFFFF", label: "API" },
  sdlc: { bg: "#1D3C5C", fg: "#FFFFFF", label: "SDLC" },
  "clean code": { bg: "#1D3C5C", fg: "#FFFFFF", label: "CC" },
};

const featured = [
  "JavaScript",
  "C#",
  ".NET",
  "ASP.NET Core",
  "Java",
  "Python",
  "SSMS",
  "AWS",
] as const;

export function featuredStack() {
  return featured;
}

export default function TechIcon({
  name,
  size = 18,
}: {
  name: string;
  size?: number;
}) {
  const def = icons[name.toLowerCase()] ?? {
    bg: "#1D3C5C",
    fg: "#FFFFFF",
    label: name.slice(0, 3).toUpperCase(),
  };
  const fontSize = def.label.length >= 4 ? 6 : def.label.length === 3 ? 7.5 : 9;

  return (
    <svg
      className="tech-icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      role="img"
      aria-label={`${name} icon`}
    >
      <rect width="24" height="24" rx="5" fill={def.bg} />
      <text
        x="12"
        y="12.5"
        textAnchor="middle"
        dominantBaseline="central"
        fill={def.fg}
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        fontSize={fontSize}
        fontWeight="800"
        letterSpacing="-0.3"
      >
        {def.label}
      </text>
    </svg>
  );
}
