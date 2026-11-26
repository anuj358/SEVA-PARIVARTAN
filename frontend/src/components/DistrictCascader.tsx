import React, { useMemo } from 'react'
import {
  Grid,
  TextField,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Typography,
  Box
} from '@mui/material'
import upDistrictsData from '../data/up-districts-blocks'

interface DistrictCascaderProps {
  district: string
  block: string
  onDistrictChange: (district: string) => void
  onBlockChange: (block: string) => void
  districtLabel?: string
  blockLabel?: string
  required?: boolean
  disabled?: boolean
}

export default function DistrictCascader({
  district,
  block,
  onDistrictChange,
  onBlockChange,
  districtLabel = 'District (ज़िला)',
  blockLabel = 'Administrative Block (विकास खंड)',
  required = true,
  disabled = false
}: DistrictCascaderProps) {

  // Get available blocks for currently selected district
  const availableBlocks = useMemo(() => {
    if (!district) return []
    const found = upDistrictsData.find(
      (d) => d.name.toLowerCase() === district.trim().toLowerCase()
    )
    return found ? found.blocks : []
  }, [district])

  const handleDistrictSelect = (selectedDistrict: string) => {
    onDistrictChange(selectedDistrict)
    // Clear previously selected block if not in new district
    onBlockChange('')
  }

  return (
    <Grid container spacing={2}>
      {/* Locked State Field */}
      <Grid item xs={12}>
        <TextField
          label="State (राज्य)"
          value="Uttar Pradesh (उत्तर प्रदेश)"
          disabled
          size="small"
          helperText="Intra-state mutual transfer strictly restricted to Uttar Pradesh"
          InputProps={{
            readOnly: true,
            sx: { bgcolor: '#F1F5F9', fontWeight: 600, color: '#1A365D' }
          }}
        />
      </Grid>

      {/* 75 UP Districts Dropdown */}
      <Grid item xs={12} sm={6}>
        <FormControl fullWidth size="small" required={required} disabled={disabled}>
          <InputLabel id="district-select-label">{districtLabel}</InputLabel>
          <Select
            labelId="district-select-label"
            value={district}
            label={districtLabel}
            onChange={(e) => handleDistrictSelect(e.target.value)}
          >
            <MenuItem value="" disabled>
              <em>Select UP District ({upDistrictsData.length} Districts)</em>
            </MenuItem>
            {upDistrictsData.map((d) => (
              <MenuItem key={d.code || d.name} value={d.name}>
                {d.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>

      {/* Cascading Administrative Blocks */}
      <Grid item xs={12} sm={6}>
        <FormControl
          fullWidth
          size="small"
          required={required}
          disabled={disabled || !district}
        >
          <InputLabel id="block-select-label">{blockLabel}</InputLabel>
          <Select
            labelId="block-select-label"
            value={block}
            label={blockLabel}
            onChange={(e) => onBlockChange(e.target.value)}
          >
            <MenuItem value="" disabled>
              <em>
                {district
                  ? `Select Block (${availableBlocks.length} Blocks)`
                  : 'Select District First'}
              </em>
            </MenuItem>
            {availableBlocks.map((b) => (
              <MenuItem key={b.code || b.name} value={b.name}>
                {b.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>
    </Grid>
  )
}
