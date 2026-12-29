import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement> & { size?: number }

function baseProps(size: number, props: IconProps) {
  const { size: _s, ...rest } = props
  return {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.9,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
    ...rest,
  }
}

export function WaterDropIcon({ size = 22, ...props }: IconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M12 2.5C12 2.5 5 10.6 5 15.2C5 19.066 8.134 22 12 22C15.866 22 19 19.066 19 15.2C19 10.6 12 2.5 12 2.5Z" />
      <path d="M9.2 15.5C9.2 17.2 10.4 18.4 12.2 18.4" />
    </svg>
  )
}

export function SunSolarIcon({ size = 22, ...props }: IconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 2V4.2M12 19.8V22M4.93 4.93L6.49 6.49M17.51 17.51L19.07 19.07M2 12H4.2M19.8 12H22M4.93 19.07L6.49 17.51M17.51 6.49L19.07 4.93" />
    </svg>
  )
}

export function DrillRigIcon({ size = 22, ...props }: IconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M12 2V17" />
      <path d="M8 5H16L14.5 9H9.5L8 5Z" />
      <path d="M10 13L14 15M10 16L14 18" />
      <path d="M12 17L10 21.5H14L12 17Z" />
      <path d="M4 21.5H20" />
    </svg>
  )
}

export function RadarSurveyIcon({ size = 22, ...props }: IconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M12 3V12L17.5 7.5" />
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" />
    </svg>
  )
}

export function SubmersiblePumpIcon({ size = 22, ...props }: IconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <rect x="8.5" y="4" width="7" height="15" rx="2" />
      <path d="M12 2V4M8.5 9H15.5M8.5 14H15.5M10.5 19V22M13.5 19V22" />
      <path d="M4 12C5.2 10.8 6.2 10.8 7 12M17 12C18.2 10.8 19.2 10.8 20 12" />
    </svg>
  )
}

export function WaterTankIcon({ size = 22, ...props }: IconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <rect x="6" y="3.5" width="12" height="10" rx="2" />
      <path d="M9 2H15M6 8.5H18" />
      <path d="M7.5 13.5L5.5 21.5M16.5 13.5L18.5 21.5M6.5 17.5H17.5M4 21.5H20" />
    </svg>
  )
}

export function FlaskTestIcon({ size = 22, ...props }: IconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M9.5 3H14.5M10.5 3V8.2L5.4 17.2C4.7 18.5 5.6 20.2 7.1 20.2H16.9C18.4 20.2 19.3 18.5 18.6 17.2L13.5 8.2V3" />
      <path d="M7.4 15H16.6" />
    </svg>
  )
}

export function SolarPanelIcon({ size = 22, ...props }: IconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M4.5 6.5H19.5L21.5 16.5H2.5L4.5 6.5Z" />
      <path d="M3.5 11.5H20.5M9.5 6.5L8.5 16.5M14.5 6.5L15.5 16.5" />
      <path d="M12 16.5V21M8 21H16" />
    </svg>
  )
}

export function BatteryPowerIcon({ size = 22, ...props }: IconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <rect x="3" y="6.5" width="16" height="11" rx="2" />
      <path d="M21 10V14" />
      <path d="M11.5 9.2L9.5 12H12.5L10.5 14.8" />
    </svg>
  )
}

export function StreetLightIcon({ size = 22, ...props }: IconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M7 21V6C7 4.3 8.3 3 10 3H16" />
      <path d="M14 3L19.5 5.5H13.5L14 3Z" />
      <path d="M15 8.5L13.8 11M17.2 8.5L18.4 11M5 21H10" />
    </svg>
  )
}

export function WrenchIcon({ size = 22, ...props }: IconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M14.7 6.3A4.5 4.5 0 0 0 8.8 12.2L4 17L7 20L11.8 15.2A4.5 4.5 0 0 0 17.7 9.3L15 12L12 9L14.7 6.3Z" />
    </svg>
  )
}

export function ServiceDynamicIcon({ iconKey, size = 24 }: { iconKey: string; size?: number }) {
  switch (iconKey) {
    case 'radar':
      return <RadarSurveyIcon size={size} />
    case 'drill':
      return <DrillRigIcon size={size} />
    case 'pump':
      return <SubmersiblePumpIcon size={size} />
    case 'wrench':
    case 'maintenance':
      return <WrenchIcon size={size} />
    case 'flask':
      return <FlaskTestIcon size={size} />
    case 'tank':
      return <WaterTankIcon size={size} />
    case 'solar-pump':
      return <SolarPanelIcon size={size} />
    case 'home-solar':
      return <SunSolarIcon size={size} />
    case 'battery':
      return <BatteryPowerIcon size={size} />
    case 'streetlight':
      return <StreetLightIcon size={size} />
    default:
      return <WaterDropIcon size={size} />
  }
}

export function WhatsAppIcon({ size = 20, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...rest}
    >
      <path d="M12.04 2C6.55 2 2.1 6.45 2.1 11.94c0 1.75.46 3.46 1.33 4.97L2 22l5.23-1.37a9.9 9.9 0 0 0 4.81 1.23h.01c5.49 0 9.94-4.45 9.94-9.94A9.93 9.93 0 0 0 12.04 2Zm5.78 14.07c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.83-.11-.42-.14-.97-.32-1.67-.62-2.94-1.27-4.86-4.23-5.01-4.43-.14-.2-1.19-1.59-1.19-3.03 0-1.44.75-2.14 1.02-2.44.27-.29.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.83 2.03.9 2.18.07.15.12.32.02.52-.1.2-.15.32-.3.49-.15.17-.31.38-.44.51-.15.15-.31.31-.13.61.17.29.77 1.27 1.65 2.06 1.14 1.01 2.09 1.33 2.39 1.48.29.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.29.4-.24.67-.15.27.1 1.73.82 2.03.97.29.15.49.22.57.34.07.13.07.72-.17 1.4Z" />
    </svg>
  )
}

export function PhoneCallIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M22 16.92V19.92A2 2 0 0 1 19.82 21.92A19.79 19.79 0 0 1 11.19 18.85A19.5 19.5 0 0 1 5.19 12.85A19.79 19.79 0 0 1 2.12 4.18A2 2 0 0 1 4.11 2H7.11A2 2 0 0 1 9.11 3.72C9.24 4.68 9.47 5.62 9.81 6.53A2 2 0 0 1 9.36 8.64L8.09 9.91A16 16 0 0 0 14.09 15.91L15.36 14.64A2 2 0 0 1 17.47 14.19C18.38 14.53 19.32 14.76 20.28 14.89A2 2 0 0 1 22 16.92Z" />
    </svg>
  )
}

export function MapPinIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M20 10C20 15.5 12 22 12 22C12 22 4 15.5 4 10A8 8 0 0 1 20 10Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

export function MailIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
      <path d="M3 6.5L12 13L21 6.5" />
    </svg>
  )
}

export function ShieldCheckIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M12 2.5L19.5 5.5V11.5C19.5 16.4 16.3 20.4 12 21.8C7.7 20.4 4.5 16.4 4.5 11.5V5.5L12 2.5Z" />
      <path d="M8.8 12.2L11 14.4L15.4 9.8" />
    </svg>
  )
}

export function CheckCircleIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <circle cx="12" cy="12" r="9.2" />
      <path d="M8.5 12.3L10.9 14.7L15.7 9.7" />
    </svg>
  )
}

export function CalculatorIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <rect x="4" y="2.5" width="16" height="19" rx="2.2" />
      <rect x="7.5" y="5.8" width="9" height="3.5" rx="0.8" />
      <path d="M8 13H8.01M12 13H12.01M16 13H16.01M8 17H8.01M12 17H12.01M16 17H16.01" strokeWidth="2.4" />
    </svg>
  )
}

export function StarIcon({ size = 16, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...rest}>
      <path d="M12 2.5L14.9 8.4L21.4 9.3L16.7 13.9L17.8 20.4L12 17.3L6.2 20.4L7.3 13.9L2.6 9.3L9.1 8.4L12 2.5Z" />
    </svg>
  )
}

export function ArrowRightIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M5 12H19M13 6L19 12L13 18" />
    </svg>
  )
}

export function MenuIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M3.5 6.5H20.5M3.5 12H20.5M3.5 17.5H20.5" />
    </svg>
  )
}

export function CloseIcon({ size = 22, ...props }: IconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M6 6L18 18M18 6L6 18" />
    </svg>
  )
}

export function SearchIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20L16.3 16.3" />
    </svg>
  )
}

export function LockIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <rect x="4.5" y="10.5" width="15" height="10.5" rx="2" />
      <path d="M8 10.5V7A4 4 0 0 1 16 7V10.5" />
    </svg>
  )
}

export function PlusIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M12 5V19M5 12H19" />
    </svg>
  )
}

export function TrashIcon({ size = 17, ...props }: IconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M4 7H20M9.5 3.5H14.5M6.5 7L7.3 19.5A1.8 1.8 0 0 0 9.1 21.2H14.9A1.8 1.8 0 0 0 16.7 19.5L17.5 7" />
    </svg>
  )
}

export function EditIcon({ size = 17, ...props }: IconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M16.2 3.8A2.1 2.1 0 0 1 19.2 6.8L8.2 17.8L4 19L5.2 14.8L16.2 3.8Z" />
    </svg>
  )
}

export function FacebookIcon({ size = 18, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...rest}
    >
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.84c0-2.52 1.49-3.91 3.78-3.91 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.44 2.91h-2.34V22c4.78-.76 8.43-4.92 8.43-9.94Z" />
    </svg>
  )
}

export function TikTokIcon({ size = 18, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...rest}
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.3 0 .6.04.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.86 4.49 6.3 6.3 0 0 0 1.86-4.48V8.74a8.18 8.18 0 0 0 4.77 1.52V6.81c-.31 0-.61-.04-.9-.12Z" />
    </svg>
  )
}

export function DownloadAppIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <rect x="6" y="2.5" width="12" height="19" rx="2.4" />
      <path d="M12 7.5V14.5M9.2 12L12 14.8L14.8 12" />
      <path d="M10.5 18.5H13.5" />
    </svg>
  )
}

export function FileDownloadIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M12 3.5V15M7.5 10.8L12 15.3L16.5 10.8" />
      <path d="M4.5 17.5V19A1.5 1.5 0 0 0 6 20.5H18A1.5 1.5 0 0 0 19.5 19V17.5" />
    </svg>
  )
}
