/**
 * Scene: a small animated picture of what each job was about.
 * Inline SVG with CSS-only motion (see "Scenes" in globals.css), so it costs no
 * extra JavaScript and stops for visitors who prefer reduced motion.
 */
const C = {
  accent: "#8488f0",
  soft: "#a3a6f5",
  panel: "#22232c",
  panel2: "#2e303b",
  ok: "#34d399",
  bad: "#f87171",
  text: "#e8e9ef",
  muted: "#a9abb8",
};

const Text = ({ children, size = 13, fill = C.text, weight = 500, ...props }) => (
  <text fontSize={size} fill={fill} fontWeight={weight} textAnchor="middle" {...props}>
    {children}
  </text>
);

const Node = ({ x, y, w = 104, h = 40, label, fill = C.panel, color = C.text, stroke = "#3a3c49" }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="10" fill={fill} stroke={stroke} />
    <Text x={x + w / 2} y={y + h / 2 + 4.5} fill={color}>
      {label}
    </Text>
  </g>
);

const Tick = ({ x, y, r = 11 }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={C.ok} />
    <path
      d={`M${x - 4.5} ${y}l3.2 3.4 6-6.6`}
      fill="none"
      stroke="#0b0c10"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </g>
);

const Flow = (props) => (
  <path className="sc-flow" fill="none" stroke={C.accent} strokeWidth="2" strokeLinecap="round" {...props} />
);

const Server = ({ x, label, lit }) => (
  <g>
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <rect
          x={x}
          y={62 + i * 36}
          width="104"
          height="30"
          rx="7"
          fill={lit ? C.accent : C.panel2}
          fillOpacity={lit ? 0.28 : 1}
          stroke={lit ? C.accent : "#3a3c49"}
        />
        <circle cx={x + 15} cy={77 + i * 36} r="3.5" fill={lit ? C.ok : C.muted} />
        <path d={`M${x + 32} ${77 + i * 36}h56`} stroke={lit ? C.soft : "#565866"} strokeWidth="3" strokeLinecap="round" />
      </g>
    ))}
    <Text x={x + 52} y="194" fill={C.muted}>
      {label}
    </Text>
  </g>
);

const scenes = {
  "store-migration": (
    <>
      <Server x={42} label="Old host" />
      <Server x={334} label="New host" lit />
      <Flow d="M156 116H324" />
      <rect x="180" y="96" width="120" height="40" rx="20" fill={C.accent} />
      <Text x="240" y="121" fill="#0b0c10" weight={700} size={14}>
        12,965 orders
      </Text>
      <Tick x={438} y={62} />
    </>
  ),
  "checkout-redesign": (
    <>
      <rect x="172" y="16" width="136" height="208" rx="18" fill={C.panel} stroke={C.accent} strokeWidth="2" />
      <path d="M222 28h36" stroke="#565866" strokeWidth="4" strokeLinecap="round" />
      {["Details", "Recipient", "Delivery", "Message"].map((label, i) => (
        <g key={label}>
          <rect x="184" y={42 + i * 34} width="112" height="27" rx="7" fill={C.panel2} />
          <Text x="196" y={60 + i * 34} textAnchor="start" size={12}>
            {label}
          </Text>
          <g className="sc-step" style={{ animationDelay: `${i * 0.7}s` }}>
            <Tick x={282} y={55.5 + i * 34} r={8} />
          </g>
        </g>
      ))}
      <rect x="184" y="181" width="112" height="30" rx="15" fill={C.accent} />
      <Text x="240" y="200.5" fill="#0b0c10" weight={700}>
        Pay
      </Text>
      <Flow d="M124 120H162" />
      <Flow d="M318 120H356" />
      <Node x={28} y={98} w={90} h={44} label="Gift" />
      <Node x={362} y={98} w={90} h={44} label="Card" />
    </>
  ),
  "store-integrations": (
    <>
      <Flow d="M196 104C160 104 170 62 138 62" />
      <Flow d="M196 136C160 136 170 178 138 178" />
      <Flow d="M284 104C320 104 310 62 342 62" />
      <Flow d="M284 136C320 136 310 178 342 178" />
      <Node x={34} y={42} label="Stock" />
      <Node x={34} y={158} label="Courier" />
      <Node x={342} y={42} label="CRM" />
      <Node x={342} y={158} label="Partners" />
      <rect x="194" y="88" width="92" height="64" rx="14" fill={C.accent} />
      <Text x="240" y="125" fill="#0b0c10" weight={700} size={15}>
        Store
      </Text>
    </>
  ),
  "store-pages": (
    <>
      {["Checkout", "Account", "Content"].map((label, i) => (
        <g key={label} className="sc-float" style={{ animationDelay: `${i * 0.6}s` }}>
          <rect x={30 + i * 146} y="48" width="128" height="124" rx="10" fill={C.panel} stroke={i === 1 ? C.accent : "#3a3c49"} />
          <path d={`M${30 + i * 146} 68h128`} stroke="#3a3c49" />
          {[0, 1, 2].map((dot) => (
            <circle key={dot} cx={42 + i * 146 + dot * 10} cy="58" r="2.5" fill={C.muted} />
          ))}
          <rect x={42 + i * 146} y="80" width="104" height="24" rx="5" fill={C.accent} fillOpacity={i === 1 ? 1 : 0.35} />
          <path
            d={`M${44 + i * 146} 118h84M${44 + i * 146} 134h${[60, 92, 74][i]}M${44 + i * 146} 150h${[88, 56, 96][i]}`}
            stroke="#565866"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </g>
      ))}
      {["Checkout", "Account", "Content"].map((label, i) => (
        <Text key={label} x={94 + i * 146} y="202" fill={C.muted}>
          {label}
        </Text>
      ))}
    </>
  ),
  "order-fulfilment": (
    <>
      <Node x={28} y={92} w={112} h={56} label="New order" fill={C.accent} color="#0b0c10" stroke={C.accent} />
      <Flow d="M150 120H186" />
      <rect x="214" y="40" width="76" height="52" rx="5" fill={C.panel2} stroke="#3a3c49" />
      <rect x="196" y="84" width="112" height="56" rx="10" fill={C.panel} stroke={C.accent} strokeWidth="2" />
      <circle cx="290" cy="100" r="4" fill={C.ok} />
      <g className="sc-float">
        <rect x="214" y="124" width="76" height="72" rx="5" fill={C.text} />
        {[140, 153, 166, 179].map((y, i) => (
          <path key={y} d={`M226 ${y}h${[52, 40, 48, 28][i]}`} stroke={C.accent} strokeWidth="4" strokeLinecap="round" />
        ))}
      </g>
      <Flow d="M318 112H350" />
      <rect x="360" y="66" width="92" height="108" rx="12" fill={C.panel} stroke="#3a3c49" />
      <path
        d="M378 82h16v16h-16zM418 82h16v16h-16zM378 122h16v16h-16zM402 86h8v8h-8zM402 102h8v8h-8zM418 106h8v8h-8zM402 122h8v16h-8zM418 122h16v6h-16zM426 132h8v6h-8z"
        fill={C.soft}
      />
      <Text x="406" y="161" size={12}>
        Video card
      </Text>
      <Text x="252" y="220" fill={C.muted} size={12}>
        Packing slip
      </Text>
      <Tick x={452} y={66} />
    </>
  ),
  "malware-scanning": (
    <>
      <rect x="84" y="32" width="312" height="176" rx="14" fill={C.panel} stroke="#3a3c49" />
      {[0, 1, 2, 3, 4].map((i) => {
        const bad = i === 1 || i === 3;
        return (
          <g key={i}>
            <rect x="104" y={49 + i * 30} width="14" height="16" rx="3" fill={bad ? C.bad : "#565866"} />
            <path
              d={`M132 ${57 + i * 30}h${[130, 96, 150, 118, 84][i]}`}
              stroke={bad ? C.bad : "#565866"}
              strokeOpacity={bad ? 0.75 : 1}
              strokeWidth="5"
              strokeLinecap="round"
            />
            {bad ? (
              <Text x="350" y={62 + i * 30} fill={C.bad} size={12}>
                removed
              </Text>
            ) : (
              <Tick x={350} y={57 + i * 30} r={8} />
            )}
          </g>
        );
      })}
      <g className="sc-scan">
        <rect x="84" y="36" width="312" height="26" fill={C.accent} fillOpacity="0.14" />
        <path d="M76 62H404" stroke={C.accent} strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </>
  ),
  "card-payments": (
    <>
      <g className="sc-float">
        <rect x="36" y="70" width="150" height="96" rx="12" fill={C.accent} />
        <rect x="36" y="88" width="150" height="18" fill="#0b0c10" fillOpacity="0.55" />
        <path d="M52 128h54M52 144h32" stroke="#0b0c10" strokeWidth="6" strokeLinecap="round" />
      </g>
      <Tick x={186} y={70} />
      <Text x="226" y="62" textAnchor="start" fill={C.muted}>
        Time to place an order
      </Text>
      <rect x="226" y="78" width="218" height="38" rx="9" fill={C.panel2} />
      <Text x="240" y="102" textAnchor="start" weight={600} size={14}>
        9.2s with the plugin
      </Text>
      <rect x="226" y="128" width="218" height="38" rx="9" fill={C.panel} />
      <rect className="sc-grow" x="226" y="128" width="73" height="38" rx="9" fill={C.accent} />
      <Text x="240" y="152" textAnchor="start" fill="#0b0c10" weight={700} size={14}>
        3.1s
      </Text>
      <Text x="312" y="152" textAnchor="start" fill={C.soft} weight={600} size={14}>
        without it
      </Text>
    </>
  ),
  "headless-storefront": (
    <>
      <Node x={36} y={46} w={120} h={48} label="Place order" fill={C.accent} color="#0b0c10" stroke={C.accent} />
      <Flow d="M164 70H300" />
      <Node x={308} y={46} w={136} h={48} label="Confirmed" stroke={C.ok} />
      <Tick x={444} y={46} />
      <path d="M96 102V136" stroke="#565866" strokeWidth="2" strokeDasharray="3 6" />
      <Text x="96" y="156" fill={C.muted} size={12}>
        Later, in the
      </Text>
      <Text x="96" y="172" fill={C.muted} size={12}>
        background
      </Text>
      {["PDFs", "CRM", "Stock"].map((label, i) => (
        <g key={label} className="sc-pulse" style={{ animationDelay: `${i * 0.6}s` }}>
          <Node x={172 + i * 94} y={140} w={82} h={40} label={label} />
        </g>
      ))}
    </>
  ),
  "subscription-store": (
    <>
      <Text x="48" y="52" fill={C.muted} textAnchor="start">
        JavaScript on a category page
      </Text>
      <rect x="48" y="72" width="384" height="42" rx="10" fill={C.panel2} />
      <Text x="66" y="98" textAnchor="start" weight={600} size={15}>
        1.9 MB before
      </Text>
      <rect x="48" y="130" width="384" height="42" rx="10" fill={C.panel} />
      <rect className="sc-grow" x="48" y="130" width="133" height="42" rx="10" fill={C.accent} />
      <Text x="66" y="156" textAnchor="start" fill="#0b0c10" weight={700} size={15}>
        660 KB after
      </Text>
      <Text x="418" y="157" textAnchor="end" fill={C.soft} weight={700} size={18}>
        65% less
      </Text>
    </>
  ),
  "corporate-store": (
    <>
      {Array.from({ length: 13 }, (_, i) => (
        <g key={i} className="sc-pulse" style={{ animationDelay: `${(i % 5) * 0.35}s` }}>
          <rect x={44 + (i % 4) * 34} y={42 + Math.floor(i / 4) * 34} width="26" height="26" rx="6" fill={C.panel2} stroke="#4a4c5a" />
          <path
            d={`M${50 + (i % 4) * 34} ${62 + Math.floor(i / 4) * 34}l14-14`}
            stroke={C.bad}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
      ))}
      <Text x="108" y="200" fill={C.muted}>
        13 plugins retired
      </Text>
      <Flow d="M196 108H252" />
      <rect x="268" y="36" width="168" height="144" rx="12" fill={C.panel} stroke={C.accent} />
      <rect x="280" y="48" width="144" height="44" rx="7" fill={C.accent} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={280 + i * 50} y="102" width="44" height="42" rx="7" fill={C.accent} fillOpacity="0.32" />
      ))}
      <rect x="280" y="154" width="96" height="14" rx="7" fill={C.panel2} />
      <Text x="352" y="200" fill={C.muted}>
        Editable blocks
      </Text>
    </>
  ),
  "gift-card-program": (
    <>
      {[
        { r: -13, x: 92, fill: "#5b5fd0", ribbon: C.soft },
        { r: 13, x: 228, fill: "#34d399", ribbon: "#0b5c43" },
        { r: 0, x: 160, fill: C.accent, ribbon: "#0b0c10" },
      ].map((card, i) => (
        <g key={i} transform={`rotate(${card.r} ${card.x + 80} 160)`}>
          <g className="sc-float" style={{ animationDelay: `${i * -1.3}s` }}>
            <rect x={card.x} y="66" width="160" height="104" rx="14" fill={card.fill} stroke="#14151a" strokeWidth="3" />
            <path d={`M${card.x + 46} 67.5V168.5`} stroke={card.ribbon} strokeWidth="8" />
            <path
              d={`M${card.x + 46} 104c-20-22-32 2 0 0 32 2 20-22 0 0`}
              fill="none"
              stroke={card.ribbon}
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <path d={`M${card.x + 82} 146h56`} stroke={card.ribbon} strokeWidth="6" strokeLinecap="round" />
          </g>
        </g>
      ))}
    </>
  ),
  "managed-care": (
    <>
      <path d="M64 104H416" stroke="#3a3c49" strokeWidth="3" />
      <Flow d="M64 104H416" />
      {["Back up", "Staging", "Test", "Go live", "Report"].map((label, i) => (
        <g key={label}>
          <circle cx={64 + i * 88} cy="104" r="25" fill={C.panel} stroke={C.accent} strokeWidth="2" />
          <g className="sc-step" style={{ animationDelay: `${i * 0.7}s` }}>
            <Tick x={64 + i * 88} y={104} r={15} />
          </g>
          <Text x={64 + i * 88} y="156">
            {label}
          </Text>
        </g>
      ))}
    </>
  ),
  "headless-stack": (
    <>
      <Flow d="M152 120H186" />
      <Flow d="M294 120H328" />
      <Node x={28} y={92} w={124} h={56} label="Next.js" fill={C.accent} color="#0b0c10" stroke={C.accent} />
      <Node x={186} y={92} w={108} h={56} label="GraphQL" />
      <Node x={328} y={92} w={124} h={56} label="WooCommerce" stroke={C.accent} />
      <Text x="90" y="176" fill={C.muted} size={12}>
        What shoppers see
      </Text>
      <Text x="390" y="176" fill={C.muted} size={12}>
        Where orders live
      </Text>
    </>
  ),
};

const descriptions = {
  "store-migration": "12,965 orders moving from the old host to the new one",
  "checkout-redesign": "A phone checkout with details, recipient, delivery and message steps, then a pay button",
  "store-pages": "Checkout, account and content pages in matching designs",
  "card-payments": "Placing an order took 9.2 seconds with one plugin on and 3.1 seconds with it off",
  "store-integrations": "One store connected to stock, courier, CRM and retail partner systems",
  "order-fulfilment": "A new order prints its packing slip, with a gift card carrying a video message QR code",
  "malware-scanning": "A scan passing over files, with infected ones removed",
  "headless-storefront": "An order is confirmed at once while PDFs, CRM and stock run in the background",
  "subscription-store": "Category page JavaScript cut from 1.9 MB to 660 KB, 65 percent less",
  "corporate-store": "13 plugins retired and replaced by editable page blocks",
  "gift-card-program": "Three gift card designs, one for each brand",
  "managed-care": "Monthly update steps: back up, staging, test, go live, report",
  "headless-stack": "A Next.js storefront connected to WooCommerce through GraphQL",
};

const Scene = ({ name, className = "" }) => (
  <svg viewBox="0 0 480 240" role="img" aria-label={descriptions[name]} className={className}>
    {scenes[name]}
  </svg>
);

export default Scene;
