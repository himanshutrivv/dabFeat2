import styled from "@emotion/styled";

// Styled Components
export const TableContainer = styled.div`
  background: ${({ theme }) => theme.colors.default.card};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  box-shadow: ${({ theme }) => theme.shadows.md};
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.default.border};
`;

export const ScrollableContainer = styled.div<{ minHeight: string }>`
  overflow-x: auto;
  overflow-y: auto;
  max-height: ${(props) => props.minHeight};

  /* Custom scrollbar */
  &::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }

  &::-webkit-scrollbar-track {
    background: ${({ theme }) => theme.colors.default.muted};
  }

  &::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.colors.default.mutedForeground};
    border-radius: ${({ theme }) => theme.borderRadius.full};
  }

  &::-webkit-scrollbar-thumb:hover {
    background: ${({ theme }) => theme.colors.default.foreground};
  }

  &::-webkit-scrollbar-corner {
    background: ${({ theme }) => theme.colors.default.muted};
  }
`;

export const StyledTable = styled.table`
  width: 100%;
  min-width: max-content;
  border-collapse: collapse;
  font-family: ${({ theme }) => theme.fonts};
`;

export const TableHeader = styled.thead`
  position: sticky;
  top: 0;
  z-index: 1;
  background: ${({ theme }) => theme.colors.default.primary};
  color: ${({ theme }) => theme.colors.default.primaryForeground};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  border-bottom: 1px solid ${({ theme }) => theme.colors.default.border};
`;

export const TableBody = styled.tbody`
  font-size: ${({ theme }) => theme.fontSizes.sm};
`;

export const TableHeaderCell = styled.th<{ width?: string; minWidth?: string }>`
  padding: ${({ theme }) => theme.spacing[4]} ${({ theme }) => theme.spacing[6]};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  text-align: left;
  color: ${({ theme }) => theme.colors.default.primaryForeground};
  white-space: nowrap;
  ${(props) => props.width && `width: ${props.width};`}
  ${(props) => props.minWidth && `min-width: ${props.minWidth};`}
`;

export const TableRow = styled.tr<{ isEven: boolean }>`
  background-color: ${(props) =>
    props.isEven
      ? props.theme.colors.default.card
      : props.theme.colors.default.secondary};
  color: ${(props) =>
    props.isEven
      ? props.theme.colors.default.cardForeground
      : props.theme.colors.default.secondaryForeground};
  transition: ${({ theme }) => theme.transitions.all};
  transform: translateY(0px);

  &:hover {
    background-color: ${(props) =>
      props.isEven
        ? props.theme.colors.default.card
        : props.theme.colors.default.secondary};
  }
`;

export const TableCell = styled.td<{ isClickable?: boolean }>`
  padding: ${({ theme }) => theme.spacing[4]} ${({ theme }) => theme.spacing[5]};
  border-bottom: 1px solid ${({ theme }) => theme.colors.default.border};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  line-height: ${({ theme }) => theme.lineHeights.normal};
  white-space: nowrap;
  color: ${({ theme }) => theme.colors.default.primary};
  cursor: ${(props) => (props.isClickable ? "pointer" : "default")};
  user-select: ${(props) => (props.isClickable ? "none" : "text")};
`;

export const CopyToast = styled.div<{ show: boolean }>`
  position: fixed;
  top: 20px;
  right: 20px;
  background: ${({ theme }) => theme.colors.default.primary};
  color: ${({ theme }) => theme.colors.default.primaryForeground};
  padding: ${({ theme }) => theme.spacing[2]} ${({ theme }) => theme.spacing[4]};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  box-shadow: ${({ theme }) => theme.shadows.lg};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  z-index: 100;
  transform: translateY(${(props) => (props.show ? "0" : "-100px")});
  opacity: ${(props) => (props.show ? "1" : "0")};
  transition: all 0.3s ease;
`;

export const PaginationContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing[2]};
  padding: ${({ theme }) => theme.spacing[4]};
  background: ${({ theme }) => theme.colors.default.background};
  border-top: 1px solid ${({ theme }) => theme.colors.default.border};
`;

export const PaginationButton = styled.button<{ isActive?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 40px;
  height: 40px;
  padding: ${({ theme }) => theme.spacing[2]} ${({ theme }) => theme.spacing[3]};
  background: ${(props) =>
    props.isActive
      ? props.theme.colors.default.primary
      : props.theme.colors.default.background};
  color: ${(props) =>
    props.isActive
      ? props.theme.colors.default.primaryForeground
      : props.theme.colors.default.foreground};
  border: 1px solid
    ${(props) =>
      props.isActive
        ? props.theme.colors.default.primary
        : props.theme.colors.default.border};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  cursor: pointer;
  transition: ${({ theme }) => theme.transitions.colors};

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.default.primary};
    color: ${({ theme }) => theme.colors.default.primaryForeground};
    border-color: ${({ theme }) => theme.colors.default.primary};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const PageInfo = styled.span`
  padding: 0 ${({ theme }) => theme.spacing[4]};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.default.mutedForeground};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
`;

export const EllipsisSpan = styled.span`
  padding: 0 ${({ theme }) => theme.spacing[2]};
  color: ${({ theme }) => theme.colors.default.mutedForeground};
`;
