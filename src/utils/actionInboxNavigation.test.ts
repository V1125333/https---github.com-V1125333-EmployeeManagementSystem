import { describe, expect, it } from 'vitest';
import { actionInboxDestination } from './actionInboxNavigation';

describe('actionInboxDestination', () => {
  it('sends leave approval items to the matching row on the Approvals page', () => {
    expect(actionInboxDestination({
      item_type: 'leave_request',
      related_entity_type: 'leave_request',
      related_entity_id: 'leave 123',
    })).toBe('/employee/approvals?leaveRequestId=leave%20123');
  });

  it('sends general inbox requests to the Requests page', () => {
    expect(actionInboxDestination({
      item_type: 'request_approval',
      related_entity_type: 'employee_request',
      related_entity_id: 'request-123',
    })).toBe('/employee/requests');
  });
});
