// Shapes from Material Symbols Outlined (Apache 2.0): https://fonts.google.com/icons
const paths = {
  mail: "M160-160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h640q33 0 56.5 23.5T880-720v480q0 33-23.5 56.5T800-160H160Zm320-280L160-640v400h640v-400L480-440Zm0-80 320-200H160l320 200ZM160-640v-80 480-400Z",
  open_in_new: "M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h280v80H200v560h560v-280h80v280q0 33-23.5 56.5T760-120H200Zm188-212-56-56 372-372H560v-80h280v280h-80v-144L388-332Z",
};

export type IconName = keyof typeof paths;

type IconProps = {
  name: IconName;
  className?: string;
};

export default function Icon({ name, className = "" }: IconProps) {
  return (
    <svg className={`icon ${className}`} viewBox="0 -960 960 960" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
