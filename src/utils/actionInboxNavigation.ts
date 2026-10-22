export interface ActionInboxNavigationItem {
  item_type: string;
  related_entity_type?: string | null;
  related_entity_id?: string | null;
}

export function actionInboxDestination(item: ActionInboxNavigationItem): string {
  const itemType = item.related_entity_type || item.item_type;

  if (itemType === 'leave_request') {
    const query = item.related_entity_id
      ? `?leaveRequestId=${encodeURIComponent(item.related_entity_id)}`
      : '';
    return `/employee/approvals${query}`;
  }

  return '/employee/requests';
}
