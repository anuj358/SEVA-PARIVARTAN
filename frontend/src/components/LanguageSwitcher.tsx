import { FormControl, InputLabel, MenuItem, Select } from '@mui/material'
import { useTranslation } from 'react-i18next'

const options = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिंदी' },
  { code: 'bn', label: 'বাংলা' },
  { code: 'ta', label: 'தமிழ்' },
  { code: 'te', label: 'తెలుగు' },
  { code: 'mr', label: 'मराठी' },
  { code: 'gu', label: 'ગુજરાતી' },
  { code: 'kn', label: 'ಕನ್ನಡ' },
  { code: 'pa', label: 'ਪੰਜਾਬੀ' },
  { code: 'or', label: 'ଓଡ଼ିଆ' },
  { code: 'ml', label: 'മലയാളം' }
]

export default function LanguageSwitcher() {
  const { i18n } = useTranslation()

  return (
    <FormControl size="small" sx={{ minWidth: 140 }}>
      <InputLabel id="lang-label">Language</InputLabel>
      <Select
        labelId="lang-label"
        label="Language"
        value={i18n.language}
        onChange={(e) => i18n.changeLanguage(e.target.value)}
      >
        {options.map((o) => (
          <MenuItem key={o.code} value={o.code}>{o.label}</MenuItem>
        ))}
      </Select>
    </FormControl>
  )
}


