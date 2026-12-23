import {
  BugReportOutlined as BugReportOutlinedIcon,
  MenuBookOutlined as MenuBookOutlinedIcon,
  ViewListRounded as ViewListRoundedIcon,
} from '@mui/icons-material';
import { Box, Radio, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { tintedIconSx } from '../../theme/pageStyles';
import type { CardType } from '../../types/board';

const issueTypes: Array<{
  id: CardType;
  title: string;
  description: string;
  icon: typeof BugReportOutlinedIcon;
}> = [
  { id: 'bug', title: 'Bug', description: 'Report a defect or issue', icon: BugReportOutlinedIcon },
  { id: 'task', title: 'Task', description: 'General work item', icon: ViewListRoundedIcon },
  { id: 'story', title: 'Story', description: 'User feature or requirement', icon: MenuBookOutlinedIcon },
];

interface IssueTypePickerProps {
  value: CardType;
  onChange: (value: CardType) => void;
  disabled?: boolean;
}

export function IssueTypePicker({ value, onChange, disabled }: IssueTypePickerProps) {
  return (
    <Box>
      <Typography sx={{ mb: 1, fontSize: 13, fontWeight: 700 }}>
        Issue Type
        <Typography component="span" sx={{ color: 'error.main', ml: 0.25 }}>
          *
        </Typography>
      </Typography>
      <Box
        sx={{
          display: 'grid',
          gap: 1.5,
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, minmax(0, 1fr))' },
        }}
      >
        {issueTypes.map((issueType) => {
          const selected = issueType.id === value;
          const Icon = issueType.icon;

          return (
            <Box
              key={issueType.id}
              component="button"
              type="button"
              aria-disabled={disabled}
              onClick={() => {
                if (!disabled) {
                  onChange(issueType.id);
                }
              }}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.25,
                width: '100%',
                textAlign: 'left',
                p: 1.5,
                borderRadius: 2,
                cursor: disabled ? 'default' : 'pointer',
                color: 'text.primary',
                font: 'inherit',
                border: '1.5px solid',
                borderColor: selected ? 'primary.main' : 'divider',
                bgcolor: selected
                  ? (theme) => alpha(theme.palette.primary.main, theme.palette.mode === 'dark' ? 0.18 : 0.08)
                  : 'background.paper',
                boxShadow: selected
                  ? (theme) => `0 0 0 3px ${alpha(theme.palette.primary.main, 0.12)}`
                  : 'none',
                opacity: disabled && !selected ? 0.55 : 1,
              }}
            >
              <Box
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: 1.5,
                  display: 'grid',
                  placeItems: 'center',
                  ...(selected
                    ? tintedIconSx
                    : {
                        bgcolor: 'action.hover',
                        color: 'text.secondary',
                      }),
                  flexShrink: 0,
                }}
              >
                <Icon fontSize="small" />
              </Box>
              <Box sx={{ minWidth: 0, flexGrow: 1 }}>
                <Typography sx={{ fontWeight: 800, lineHeight: 1.2 }}>{issueType.title}</Typography>
                <Typography sx={{ fontSize: 12, color: 'text.secondary' }}>{issueType.description}</Typography>
              </Box>
              <Radio checked={selected} disabled={disabled} size="small" tabIndex={-1} sx={{ p: 0 }} />
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
