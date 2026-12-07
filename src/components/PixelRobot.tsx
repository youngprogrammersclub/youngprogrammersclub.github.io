type Props = { variant?: "hero" | "arm" | "mini" };

export default function PixelRobot({ variant = "hero" }: Props) {
  if (variant === "arm") {
    return (
      <svg className="robot-arm-svg" viewBox="0 0 220 230" aria-hidden="true">
        <g shapeRendering="crispEdges">
          <rect x="91" y="178" width="88" height="18" fill="#4F46E5"/>
          <rect x="108" y="164" width="55" height="18" fill="#818CF8"/>
          <rect x="122" y="145" width="22" height="22" fill="#A5B4FC"/>
          <g className="arm-upper">
            <rect x="118" y="86" width="25" height="65" fill="#64748B"/>
            <rect x="111" y="78" width="39" height="18" fill="#A5B4FC"/>
            <rect x="116" y="91" width="29" height="11" fill="#4F46E5"/>
          </g>
          <g className="arm-lower">
            <rect x="125" y="34" width="22" height="61" fill="#94A3B8"/>
            <rect x="118" y="27" width="36" height="18" fill="#C7D2FE"/>
            <rect x="121" y="47" width="30" height="12" fill="#6366F1"/>
            <rect x="119" y="18" width="9" height="15" fill="#14B8A6"/>
            <rect x="144" y="18" width="9" height="15" fill="#14B8A6"/>
          </g>
          <rect x="99" y="191" width="72" height="9" fill="#312E81"/>
          <rect x="84" y="200" width="103" height="8" fill="#64748B"/>
          <rect x="95" y="208" width="80" height="7" fill="#475569"/>
        </g>
      </svg>
    );
  }

  return (
    <svg
      className={`pixel-robot-svg ${variant === "mini" ? "mini" : ""}`}
      viewBox="0 0 260 260"
      aria-hidden="true"
    >
      <g shapeRendering="crispEdges">
        <rect x="116" y="14" width="28" height="15" fill="#14B8A6"/>
        <rect x="124" y="5" width="12" height="13" fill="#14B8A6"/>
        <rect x="57" y="48" width="146" height="115" fill="#64748B"/>
        <rect x="68" y="37" width="124" height="125" fill="#CBD5E1"/>
        <rect x="79" y="51" width="102" height="91" fill="#1E293B"/>
        <rect x="91" y="72" width="22" height="22" fill="#A5F3FC"/>
        <rect x="147" y="72" width="22" height="22" fill="#A5F3FC"/>
        <rect x="96" y="77" width="12" height="12" fill="#4F46E5"/>
        <rect x="152" y="77" width="12" height="12" fill="#4F46E5"/>
        <rect x="108" y="111" width="44" height="9" fill="#14B8A6"/>
        <rect x="49" y="74" width="19" height="61" fill="#94A3B8"/>
        <rect x="192" y="74" width="19" height="61" fill="#94A3B8"/>
        <rect x="26" y="84" width="23" height="39" fill="#4F46E5"/>
        <rect x="211" y="84" width="23" height="39" fill="#4F46E5"/>
        <rect x="89" y="163" width="82" height="43" fill="#818CF8"/>
        <rect x="103" y="174" width="54" height="15" fill="#312E81"/>
        <rect x="103" y="209" width="21" height="32" fill="#64748B"/>
        <rect x="136" y="209" width="21" height="32" fill="#64748B"/>
        <rect x="93" y="237" width="37" height="13" fill="#14B8A6"/>
        <rect x="130" y="237" width="37" height="13" fill="#14B8A6"/>
        <rect x="14" y="54" width="12" height="12" fill="#FBBF24"/>
        <rect x="230" y="45" width="12" height="12" fill="#FBBF24"/>
        <rect x="214" y="180" width="9" height="9" fill="#A5F3FC"/>
        <rect x="35" y="184" width="9" height="9" fill="#A5F3FC"/>
      </g>
    </svg>
  );
}
