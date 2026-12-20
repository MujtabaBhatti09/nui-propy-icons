import { Image, type ImageProps } from 'nitro-ui-renderer';
import { Platform } from 'nitro-ui-core';
import { resolveColor, splitProps, buildViewProps, type UtilityProps, type ColorValue } from 'nui-propy-wind';

type ImageSource = NonNullable<ImageProps['image']>;
type SymbolWeight = 'ultraLight' | 'thin' | 'light' | 'regular' | 'medium' | 'semibold' | 'bold' | 'heavy' | 'black';

export type IconProps = UtilityProps & Omit<ImageProps, 'image' | 'style'> & {
  /** Imported SVG/PNG (`import Bell from './assets/icons/Bell.svg'`) or any NitroUI image source. */
  icon?: ImageSource;
  /** SF Symbol name (iOS). */
  sf?: string;
  /** Material Symbol name (Android; iOS too when `sf` is not given). Needs nitro-ui-material-symbols. */
  material?: string;
  /** Filled Material Symbol. */
  filled?: boolean;
  /** Symbol stroke weight. */
  weight?: SymbolWeight;
  /** Width and height in pt. Default 24. */
  size?: number;
  /** Tint colour (token, CSS string or number). Default: icon's own colours. */
  color?: ColorValue;
  style?: ImageProps['style'];
};

/** One icon component for bundled SVG/PNG assets, SF Symbols and Material Symbols, tinted natively. */
export function Icon({
  icon, sf, material, filled, weight, size = 24, color, resizeMode = 'contain', layout, style, ...rest
}: IconProps) {
  const { util, rest: native } = splitProps(rest);
  let source: ImageSource | undefined = icon;
  if (!source && sf && (Platform.OS === 'ios' || !material)) source = { sfSymbol: sf, weight } as any;
  if (!source && material) source = { materialSymbol: material, fill: filled, weight } as any;
  if (!source) return null;
  const built = buildViewProps(util, { width: size, height: size, ...layout }, style, false);
  if (color !== undefined) built.style.tintColor = resolveColor(color);
  return <Image {...(native as object)} image={source} resizeMode={resizeMode} {...built} />;
}

/** Wrap an imported asset into a reusable icon component: `export const Bell = createIcon(BellSvg)`. */
export function createIcon(icon: ImageSource, defaults: Partial<IconProps> = {}) {
  const C = (props: Partial<IconProps>) => <Icon icon={icon} {...defaults} {...props} />;
  return C;
}
