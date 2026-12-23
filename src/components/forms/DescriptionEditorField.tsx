import {
  CodeRounded as CodeRoundedIcon,
  FormatBoldRounded as FormatBoldRoundedIcon,
  FormatItalicRounded as FormatItalicRoundedIcon,
  FormatListBulletedRounded as FormatListBulletedRoundedIcon,
  FormatListNumberedRounded as FormatListNumberedRoundedIcon,
  FormatUnderlinedRounded as FormatUnderlinedRoundedIcon,
  LinkRounded as LinkRoundedIcon,
} from '@mui/icons-material';
import { Box, Grid, IconButton, MenuItem, Stack, TextField } from '@mui/material';
import { useFieldApi } from '@data-driven-forms/react-form-renderer';
import { useEffect, useRef, useState } from 'react';
import { accentSurface, mutedSurface } from '../../theme/theme';
import { FieldLabel } from './FieldLabel';
import type { FieldComponentProps } from './fieldProps';
import { getFieldGridProps } from './gridProps';
import { escapeHtml, toEditorHtml } from './richText';

type BlockStyle = 'p' | 'h2';

export function DescriptionEditorField(props: FieldComponentProps) {
  const { input, label, placeholder, isDisabled, FormFieldGridProps } = useFieldApi(props);
  const grid = getFieldGridProps(FormFieldGridProps);
  const editorRef = useRef<HTMLDivElement | null>(null);
  const value = String(input.value ?? '');
  const disabled = Boolean(isDisabled);
  const lastValueRef = useRef<string | null>(null);
  const [blockStyle, setBlockStyle] = useState<BlockStyle>('p');
  const [isEmpty, setIsEmpty] = useState(!value.trim());

  useEffect(() => {
    const node = editorRef.current;
    if (!node || lastValueRef.current === value) {
      return;
    }

    lastValueRef.current = value;
    const nextHtml = toEditorHtml(value);
    if (node.innerHTML !== nextHtml) {
      node.innerHTML = nextHtml;
    }
    setIsEmpty(!node.textContent?.trim());
  }, [value]);

  const emitChange = () => {
    const node = editorRef.current;
    if (!node) {
      return;
    }
    const html = node.innerHTML === '<br>' ? '' : node.innerHTML;
    lastValueRef.current = html;
    setIsEmpty(!node.textContent?.trim());
    input.onChange(html);
  };

  const runCommand = (command: string, commandValue?: string) => {
    if (disabled) {
      return;
    }
    editorRef.current?.focus();
    document.execCommand(command, false, commandValue);
    emitChange();
  };

  const applyLink = () => {
    if (disabled) {
      return;
    }
    const href = window.prompt('Enter a URL', 'https://');
    if (!href) {
      return;
    }
    runCommand('createLink', href);
  };

  const applyCode = () => {
    if (disabled) {
      return;
    }
    const selection = window.getSelection();
    const selected = escapeHtml(selection?.toString() || 'code');
    runCommand('insertHTML', `<code>${selected}</code>`);
  };

  return (
    <Grid item xs={grid.xs ?? 12} md={grid.md}>
      <FieldLabel label={label} />
      <Box
        sx={{
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 2,
          overflow: 'hidden',
          bgcolor: disabled ? mutedSurface : 'background.paper',
        }}
      >
        <Stack
          direction="row"
          spacing={0.25}
          alignItems="center"
          sx={{
            px: 1,
            py: 0.5,
            bgcolor: mutedSurface,
            borderBottom: '1px solid',
            borderColor: 'divider',
            flexWrap: 'wrap',
          }}
        >
          <TextField
            select
            size="small"
            value={blockStyle}
            disabled={disabled}
            variant="standard"
            onChange={(event) => {
              const nextStyle = event.target.value as BlockStyle;
              setBlockStyle(nextStyle);
              runCommand('formatBlock', nextStyle);
            }}
            InputProps={{ disableUnderline: true }}
            sx={{ minWidth: 96, mr: 0.5, '& .MuiSelect-select': { fontSize: 13, fontWeight: 600 } }}
          >
            <MenuItem value="p">Normal</MenuItem>
            <MenuItem value="h2">Heading</MenuItem>
          </TextField>
          <IconButton
            size="small"
            aria-label="Bold"
            disabled={disabled}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => runCommand('bold')}
          >
            <FormatBoldRoundedIcon fontSize="small" />
          </IconButton>
          <IconButton
            size="small"
            aria-label="Italic"
            disabled={disabled}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => runCommand('italic')}
          >
            <FormatItalicRoundedIcon fontSize="small" />
          </IconButton>
          <IconButton
            size="small"
            aria-label="Underline"
            disabled={disabled}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => runCommand('underline')}
          >
            <FormatUnderlinedRoundedIcon fontSize="small" />
          </IconButton>
          <IconButton
            size="small"
            aria-label="Bulleted list"
            disabled={disabled}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => runCommand('insertUnorderedList')}
          >
            <FormatListBulletedRoundedIcon fontSize="small" />
          </IconButton>
          <IconButton
            size="small"
            aria-label="Numbered list"
            disabled={disabled}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => runCommand('insertOrderedList')}
          >
            <FormatListNumberedRoundedIcon fontSize="small" />
          </IconButton>
          <IconButton
            size="small"
            aria-label="Insert link"
            disabled={disabled}
            onMouseDown={(event) => event.preventDefault()}
            onClick={applyLink}
          >
            <LinkRoundedIcon fontSize="small" />
          </IconButton>
          <IconButton
            size="small"
            aria-label="Code"
            disabled={disabled}
            onMouseDown={(event) => event.preventDefault()}
            onClick={applyCode}
          >
            <CodeRoundedIcon fontSize="small" />
          </IconButton>
        </Stack>
        <Box sx={{ position: 'relative' }}>
          {isEmpty ? (
            <Box
              sx={{
                position: 'absolute',
                top: 12,
                left: 16,
                color: 'text.disabled',
                pointerEvents: 'none',
              }}
            >
              {placeholder}
            </Box>
          ) : null}
          <Box
            ref={editorRef}
            role="textbox"
            aria-multiline
            aria-label={label}
            contentEditable={!disabled}
            suppressContentEditableWarning
            onInput={emitChange}
            onBlur={input.onBlur}
            onFocus={input.onFocus}
            sx={{
              minHeight: 112,
              px: 1.5,
              py: 1.25,
              outline: 'none',
              color: disabled ? 'text.secondary' : 'text.primary',
              '& h2': { fontSize: 20, fontWeight: 800, m: 0, mb: 1 },
              '& p': { m: 0, mb: 1 },
              '& ul, & ol': { mt: 0, mb: 1, pl: 3 },
              '& code': {
                px: 0.5,
                py: 0.15,
                borderRadius: 0.75,
                bgcolor: accentSurface,
                fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                fontSize: 13,
              },
              '& a': { color: 'primary.main' },
            }}
          />
        </Box>
      </Box>
    </Grid>
  );
}
