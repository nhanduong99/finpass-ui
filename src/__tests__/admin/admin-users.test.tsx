import React from 'react';
import { render, screen } from '@testing-library/react';
import { Client } from "../../shared/model/client";
import { Facility } from "../../shared/model/facility";
import { UserRoleViewModel } from '../../security/model/user-role';
import { FilteredUserInfo } from "../../admin/models/filtered-user-info";
import { Provider } from 'react-redux';
import { UserInfoClient } from '../../admin/models/user-info-client';
import { UserInfoFacility } from '../../admin/models/user-info-facility';
import AdminUsersFilter from '../../admin/components/admin-users/admin-users-filter';
import AdminUsersFilterResults from "../../admin/components/admin-users/admin-users-filter-results";
import store from '../../shared/state/store';

interface AdminUsersResultsProps {
  data: FilteredUserInfo[];
  onRowMenuEdit: (selectedUserId: number) => void;
  onRowMenuDetails: (selectedUserId: number) => void;
  onRowMenuResendInvitation: (selectedUserId: number) => void;
  onRowMenuDeactivate: (selectedUserId: number) => void;
  onRowMenuReactivate: (selectedUserId: number) => void;
  handleGetUserCognitoStatus: () => void;
  isUserSearchActive: boolean;
}

interface AdminUsersFilterProps {
  clients: UserInfoClient[];
  roles: UserRoleViewModel[];
  facilities: UserInfoFacility[];
  handleClientFilterChange: (clientId: number) => void;
  handleFacilityFilterChange: (roleId: number) => void;
  handleUserNameFilterChange: (userName: string) => void;
  handleRoleFilterChange: (roleId: number) => void;
}

const mockUsersTableData: FilteredUserInfo[] = [
  {
    userId: 1,
    fullName: "Adam Jones",
    email: "aaa@bbb.com",
    userRole: "Admin",
    status: "active",
    domainAccess: "",
    hasFacilityLvlAccess: false,
    clients: [],
    isActive: true
  },
  {
    userId: 2,
    fullName: "Jessica Black",
    email: "aaa@bbb.com",
    userRole: "Admin",
    status: "active",
    domainAccess: "",
    hasFacilityLvlAccess: false,
    clients: [],
    isActive: true
  },
];


const mockClients: Client[] = [
  {
    clientId: 111,
    clientName: "Client 01",
    allowedFacilities: [],
    userClientScopeId: 123456,
    isAll: false
  },
];

const mockRoles: UserRoleViewModel[] = [
  {
    roleName: "Role 01",
    roleDesc: 'test',
    roleType: 'test',
    isActive: true,
    navigation: []
  }
];

const mockFacilities: Facility[] = [
  {
    facilityId: 777,
    facilityName: "Facility 01",
    userFacilityScopeId: 123456
  },
];

describe('AdminUsersFilterResults', () => {
  const props: AdminUsersResultsProps = {
    data: mockUsersTableData,
    isUserSearchActive: true,
    onRowMenuEdit: jest.fn(),
    onRowMenuDetails: jest.fn(),
    onRowMenuResendInvitation: jest.fn(),
    onRowMenuDeactivate: jest.fn(),
    onRowMenuReactivate: jest.fn(),
    handleGetUserCognitoStatus: jest.fn()
  };

  const filterProps: AdminUsersFilterProps = {
    clients: mockClients,
    roles: mockRoles,
    facilities: mockFacilities,
    handleClientFilterChange: jest.fn(),
    handleFacilityFilterChange: jest.fn(),
    handleUserNameFilterChange: jest.fn(),
    handleRoleFilterChange: jest.fn()
  };

  it('should show data in the results table', () => {
    const { getByTestId } = render(
      <Provider store={store}>
        <AdminUsersFilterResults {...props} />
      </Provider>
    );

    const table = screen.getByTestId("results");
    expect(table).toBeInTheDocument();
  });

  it("should show data in the results table", () => {
    const { getByTestId } = render(
      <Provider store={store}>
        <AdminUsersFilterResults {...props} />
      </Provider>
    );

    const rows = screen.getAllByTestId("result-row");
    expect(rows.length).toBe(mockUsersTableData.length);
  });

  it("loads filter form component", () => {
    const { getByTestId } = render(
      <Provider store={store}>
        <AdminUsersFilter {...filterProps} />
      </Provider>
    );

    const form = screen.getByTestId("filter-form");
    expect(form).toBeInTheDocument();
  });
});

