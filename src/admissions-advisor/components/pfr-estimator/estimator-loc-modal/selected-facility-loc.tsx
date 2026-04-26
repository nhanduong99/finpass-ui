import {
  LoadingOverlay,
  TextField,
  sortFacilityLevelOfCare,
  getRateAndLosFromQuoteMethod,
  updateRateLosByQuoteMethod
} from "@finpay-development/shared-components";
import HighlightOffSharpIcon from "@mui/icons-material/HighlightOffSharp";
import SearchIcon from "@mui/icons-material/Search";
import {
  Grid,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField as MuiTextField,
} from "@mui/material";
import Checkbox from "@mui/material/Checkbox";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  apiStatus,
  EditEstLevelOfCare,
  EstLevelOfCare,
  RatesLos,
} from "../../../models/estimator";
import { RootState } from "../../../../shared/state/root-reducer";
import { AppDispatch } from "../../../../shared/state/store";
import {
  clearConfigGetLOCStatus,
  clearClientLocStatus,
} from "../../../state/estimator-slice";
import { configGetLOC } from "../../../../admin-configuration/state/admin-configuration-thunk";
import { getClientLevelsOfCare } from "../../../state/estimator-thunk";
import { Utils } from "../../../../shared/utils";
import { admissionsAdvisorUtils } from "../../../utils/admission-advisor-utils";

interface EstSelectedFacilityLocProps {
  clientId: number | undefined;
  facilityId: number | undefined;
  quoteMethod: string | undefined;
  selectedLocs: EditEstLevelOfCare[];
  handleSelections: (
    selectedCopy: EditEstLevelOfCare[],
    isValid: boolean
  ) => void;
}

export function EstSelectedFacilityLoc(props: EstSelectedFacilityLocProps) {
  const { clientId, facilityId, quoteMethod, selectedLocs, handleSelections } = props;
  const [isLoading, setIsLoading] = useState(true);
  const [rows, setRows] = useState<EditEstLevelOfCare[]>();
  const [originalRows, setOriginalRows] = useState<EditEstLevelOfCare[]>();
  const [selectedFacilityLocs, setSelectedFacilityLocs] = useState<EditEstLevelOfCare[]>([]);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [searched, setSearched] = useState<string>("");
  const [page, setPage] = useState(0);
  const dispatch = useDispatch<AppDispatch>();
  const paramId = -2;

  const state = {
    masterLevelsOfCareState: useSelector(
      (state: RootState) =>
        state.adminContext.adminConfigurationContext?.levelsOfCare
    ),
    configGetLOCStatus: useSelector(
      (state: RootState) =>
        state.admissionsAdvisorContext.estimatorContext.isLoading
          .configGetLOCStatus
    ),
    isLoadingMasterLoc: useSelector(
      (state: RootState) =>
        state.admissionsAdvisorContext.estimatorContext.isLoading
          .isLoadingMasterLoc
    ),
    clientLevelsOfCareState: useSelector(
      (state: RootState) =>
        state.admissionsAdvisorContext.estimatorContext?.clientLevelsOfCare
    ),
    getClientLOCStatus: useSelector(
      (state: RootState) =>
        state.admissionsAdvisorContext.estimatorContext.isLoading
          .getClientLOCStatus
    ),
    isLoadingClientLoc: useSelector(
      (state: RootState) =>
        state.admissionsAdvisorContext.estimatorContext.isLoading
          .isLoadingClientLoc
    ),
    vob: useSelector(
      (state: RootState) => state.admissionsAdvisorContext?.vobContext.vob
    ),
  };
  const {
    isLoadingMasterLoc,
    configGetLOCStatus,
    masterLevelsOfCareState,
    clientLevelsOfCareState,
    getClientLOCStatus,
    isLoadingClientLoc,
    vob,
  } = state;

  useEffect(() => {
    dispatch(configGetLOC(paramId));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!isLoadingMasterLoc && configGetLOCStatus === apiStatus.success) {
      // config Levels of Care has loaded
      dispatch(clearConfigGetLOCStatus());
      getLevelsOfCareByClient();
    }

    if (!isLoadingClientLoc && getClientLOCStatus === apiStatus.success) {
      // client Levels of Care has loaded
      dispatch(clearClientLocStatus());
      setIsLoading(false);
      // filter by facilityId
      if (clientLevelsOfCareState !== undefined) {
        let clientLevelsOfCareFilteredByFacilityId = clientLevelsOfCareState.filter(cloc => cloc.clientFacilityId === facilityId);
        const sortedData: EstLevelOfCare[] = sortFacilityLevelOfCare(clientLevelsOfCareFilteredByFacilityId);
        loadSelectedFacilityLoc(sortedData);
      }
      //loadMultiFacilityLoc(clientLevelsOfCareState);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoadingMasterLoc, isLoadingClientLoc]);

  const getLevelsOfCareByClient = () => {
    if (state?.masterLevelsOfCareState?.length > 0) {
      const config: any = {
        paramId: paramId,
        clientId: clientId,
        payerPlanId: vob.plan.payorPlanId,
        filterByPayerPlanId: true,
        masterListLevelsOfCare: masterLevelsOfCareState,
      };
      dispatch(getClientLevelsOfCare(config));
    }
  };

  useEffect(() => {
    setSelectedFacilityLocs(selectedLocs);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadSelectedFacilityLoc = (selectedFacLoc: EstLevelOfCare[]) => {
    let facilityLocs: EditEstLevelOfCare[] = [];

    selectedFacLoc.forEach((loc) => {
      let locCopy: EditEstLevelOfCare = Utils.deepClone(loc);
      let ratesLos: RatesLos =
        getRateAndLosFromQuoteMethod(
          locCopy,
          quoteMethod!,
          vob.payer?.inNetwork!
        );
      locCopy.manualRatesLos = {
        pdrRate: ratesLos.pdrRate,
        losDays: 0,
      };
      locCopy.scaRatesLos = {
        pdrRate: 0,
        losDays: 0,
      };
      locCopy.selectedRateLos = {
        pdrRate: ratesLos.pdrRate,
        losDays: ratesLos.losDays,
      };
      if (vob.selfPay) {
        if (locCopy?.facilityPayorLocRateLos?.isCovered) {
          locCopy.facilityPayorLocRateLos.isCovered = false;
        }
      }
      if (!locCopy.facilityLevelOfCareCode) {
        locCopy.facilityLevelOfCareCode = "";
      }
      if (!locCopy.facilityLevelOfCareName) {
        locCopy.facilityLevelOfCareName = "";
      }
      facilityLocs.push(locCopy);
    });

    setRows(facilityLocs);
    setOriginalRows(facilityLocs);

    // clean up prior selectedFacility state
    const selectedFacilityLocsCopy: EditEstLevelOfCare[] = [];
    selectedFacilityLocs.forEach((loc, idx) => {
      let sourceLocIdx = facilityLocs.findIndex(
        (facLoc) => loc.cfgLevelOfCareId === facLoc.cfgLevelOfCareId
      );
      if (sourceLocIdx > -1) {
        let locCopy: EditEstLevelOfCare = Utils.deepClone(loc);
        if (!locCopy.facilityLocRlos) {
          locCopy.facilityLocRlos = facilityLocs[sourceLocIdx].facilityLocRlos;
        }
        if (!locCopy.manualRatesLos) {
          locCopy.manualRatesLos = facilityLocs[sourceLocIdx].manualRatesLos;
        }
        if (!locCopy.selectedRateLos) {
          locCopy.selectedRateLos = facilityLocs[sourceLocIdx].selectedRateLos;
        }
        if (!locCopy.scaRatesLos) {
          locCopy.scaRatesLos = facilityLocs[sourceLocIdx].scaRatesLos;
        }
        selectedFacilityLocsCopy.push(locCopy);
      }
    });
    setSelectedFacilityLocs(selectedFacilityLocsCopy);
  };

  const checkIsFormValid = (selectedCopy: EditEstLevelOfCare[]) => {
    return (
      selectedCopy.length > 0 &&
      selectedCopy.every(
        (currentLoc) =>
          !isNaN(currentLoc.selectedRateLos?.losDays!) &&
          !isNaN(currentLoc.selectedRateLos?.pdrRate!)
      )
    );
  };

  const requestSearch = (searchedVal: string) => {
    setSearched(searchedVal);
    const filteredRows = originalRows?.filter((row) => {
      return (
        row
          ?.facilityLevelOfCareName!.toLowerCase()
          .includes(searchedVal.toLowerCase()) ||
        row?.facilityLevelOfCareCode
          ?.toString()
          .toLowerCase()
          .includes(searchedVal.toLowerCase())
      );
    });
    setRows(filteredRows);
    setPage(0);
  };

  const cancelSearch = () => {
    setSearched("");
    requestSearch(searched);
  };

  const clearSelectedLocs = () => {
    setSelectedFacilityLocs([]);
  };

  const handleCheckboxClick = (row: EditEstLevelOfCare) => {
    let index;
    let selectedCopy = [...selectedFacilityLocs];
    index = selectedCopy.findIndex(
      (el) => el.cfgLevelOfCareId === row.cfgLevelOfCareId
    );
    if (index > -1) {
      selectedCopy.splice(
        selectedCopy.findIndex((el) => {
          return el.cfgLevelOfCareId === row.cfgLevelOfCareId;
        }),
        1
      );
    } else {
      selectedCopy.push(row as EditEstLevelOfCare);
    }

    setSelectedFacilityLocs(selectedCopy);
    const isFormValid = checkIsFormValid(selectedCopy);
    handleSelections(selectedCopy, isFormValid);
  };

  const changeRateLos = (
    loc: EditEstLevelOfCare,
    value: string,
    rate: boolean
  ) => {
    const keyNum: number | undefined = value !== "" ? +value : undefined;
    let selectedCopy = Utils.deepClone(selectedFacilityLocs);
    let updatedLoc: EditEstLevelOfCare =
      updateRateLosByQuoteMethod(
        loc,
        quoteMethod!,
        keyNum,
        rate
      );
    let index = selectedCopy.findIndex(
      (el: EditEstLevelOfCare) => el.cfgLevelOfCareId === loc.cfgLevelOfCareId
    );
    if (selectedCopy[index]) {
      selectedCopy[index] = updatedLoc;
    }
    setSelectedFacilityLocs(selectedCopy);
    const isFormValid = checkIsFormValid(selectedCopy);
    handleSelections(selectedCopy, isFormValid);
  };

  const editableRateLos = (
    loc: EditEstLevelOfCare,
    value: number | null | undefined,
    rate: boolean
  ) => {
    let returnData = <></>;

    switch (quoteMethod) {
      case "avglos":
        returnData = <>{value}</>;
        break;
      case "sca":
        if (rate) {
          returnData = (
            <MuiTextField
              type="number"
              style={{ width: "6em" }}
              value={value}
              onChange={(e) => changeRateLos(loc, e.target.value, rate)}
            />
          );
        } else {
          returnData = (
            <MuiTextField
              type="number"
              style={{ width: "4.5em" }}
              value={value}
              onChange={(e) => changeRateLos(loc, e.target.value, rate)}
            />
          );
        }
        break;
      case "rlos":
        returnData = <>{value}</>;
        break;
      case "manual":
        if (rate) {
          returnData = <>{value}</>;
        } else {
          returnData = (
            <MuiTextField
              type="number"
              style={{ width: "4.5em" }}
              value={value}
              onChange={(e) => changeRateLos(loc, e.target.value, rate)}
            />
          );
        }
        break;
      default:
      // nothing
    }
    return returnData;
  };

  const isSelected = (cfgLevelOfCareId: number) =>
    selectedFacilityLocs.findIndex(
      (el) => el.cfgLevelOfCareId === cfgLevelOfCareId
    ) !== -1;

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  return (
    <>
      {isLoading ? (
        <Grid
          container
          direction="row"
          justifyContent="center"
          alignItems="center"
        >
          <LoadingOverlay />
        </Grid>
      ) : (
        <>
          <Grid item xs={5} className="pb-2" direction="column">
            <TextField
              placeholder="Search by code or name"
              name="searched"
              value={searched}
              onChange={(event: any) => requestSearch(event?.target?.value)}
              onBlur={() => cancelSearch()}
              startAdornment={<SearchIcon />}
            />
          </Grid>
          <TableContainer component={Paper}>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell></TableCell>
                  <TableCell>Code</TableCell>
                  <TableCell>Level of Care</TableCell>
                  {quoteMethod === "sca" && <TableCell>Rate</TableCell>}
                  <TableCell>Days/Sessions</TableCell>
                  <TableCell>Covered</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
							{rows?.slice!(
									page * rowsPerPage,
									page * rowsPerPage + rowsPerPage
								).map((row: EditEstLevelOfCare) => {
                  const isItemSelected = isSelected(row?.cfgLevelOfCareId);
                  const selectedRow: EditEstLevelOfCare =
                    selectedFacilityLocs[
                      selectedFacilityLocs.findIndex(
                        (el) => el.cfgLevelOfCareId === row.cfgLevelOfCareId
                      )
                    ];
                  const ratesLos: RatesLos = isItemSelected
                    ? getRateAndLosFromQuoteMethod(
                        selectedRow,
                        quoteMethod!,
                        vob.payer?.inNetwork!
                      )
                    : getRateAndLosFromQuoteMethod(
                        row,
                        quoteMethod!,
                        vob.payer?.inNetwork!
                      );

                  return (
                    <TableRow key={row.cfgLevelOfCareId}>
                      <TableCell>
                        <Checkbox
                          onClick={() => handleCheckboxClick(row)}
                          className="selectCheckbox"
                          checked={isItemSelected}
                        />
                      </TableCell>
                      <TableCell>{row?.facilityLevelOfCareCode}</TableCell>
                      <TableCell>{row?.facilityLevelOfCareName}</TableCell>
                      {quoteMethod === "sca" && (
                        <TableCell>
                          {isItemSelected ? (
                            editableRateLos(selectedRow, ratesLos.pdrRate, true)
                          ) : (
                            <>
                              {quoteMethod === "sca" || quoteMethod === "manual"
                                ? ""
                                : ratesLos.pdrRate}
                            </>
                          )}
                        </TableCell>
                      )}
                      <TableCell>
                        {isItemSelected ? (
                          editableRateLos(selectedRow, ratesLos.losDays, false)
                        ) : (
                          <>
                            {quoteMethod === "sca" || quoteMethod === "manual"
                              ? ""
                              : ratesLos.losDays}
                          </>
                        )}
                      </TableCell>
                      <TableCell>
                        {row?.facilityPayorLocRateLos?.isCovered ? <>Yes</> : <>No</>}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>

            <Grid container justifyContent="space-between">
              <Grid item>
                <IconButton
                  title="clear selected"
                  style={{ fontSize: "1.5rem", marginLeft: "1.25rem" }}
                  onClick={() => clearSelectedLocs()}
                  size="large"
                >
                  <HighlightOffSharpIcon color="error" /> Clear selected
                </IconButton>
              </Grid>
              <Grid item>
                <TablePagination
                  component="div"
                  rowsPerPageOptions={[
                    5,
                    10,
                    50,
                    { value: rows?.length!, label: "All" },
                  ]}
                  count={rows?.length!}
                  rowsPerPage={rowsPerPage}
                  page={page}
                  labelRowsPerPage={"View"}
                  onPageChange={handleChangePage}
                  onRowsPerPageChange={handleChangeRowsPerPage}
                />
              </Grid>
            </Grid>
          </TableContainer>
        </>
      )}
    </>
  );
}
