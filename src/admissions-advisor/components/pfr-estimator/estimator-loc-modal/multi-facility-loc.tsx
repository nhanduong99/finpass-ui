import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../../shared/state/root-reducer";
import { AppDispatch } from "../../../../shared/state/store";
import {
  apiStatus,
  EditEstLevelOfCare,
  EstLevelOfCare,
  FacilityLocListItem,
  PayorLocRateLos,
  RatesLos,
} from "../../../models/estimator";
import {
  LoadingOverlay,
  TextField,
  getRateAndLosFromQuoteMethod,
  updateRateLosByQuoteMethod
} from "@finpay-development/shared-components";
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
  FormControl,
  InputLabel,
  MenuItem,
	Typography,
} from "@mui/material";
import Checkbox from "@mui/material/Checkbox";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import SearchIcon from "@mui/icons-material/Search";
import HighlightOffSharpIcon from "@mui/icons-material/HighlightOffSharp";
import { configGetLOC } from "../../../../admin-configuration/state/admin-configuration-thunk";
import { getClientLevelsOfCare } from "../../../state/estimator-thunk";
import {
  clearClientLocStatus,
  clearConfigGetLOCStatus,
} from "../../../state/estimator-slice";
import { ImplementationFacility } from "../../../../implementation-specialist/components/implementation-clients/details/models/implementation-facility";
import { Utils } from "../../../../shared/utils";
import { admissionsAdvisorUtils } from "../../../utils/admission-advisor-utils";
import _ from "lodash";

interface EstMultiFacilityLocProps {
  clientId: number | undefined;
  facilityId: number | undefined;
  quoteMethod: string | undefined;
	selectedLocs: EditEstLevelOfCare[];
  handleSelections: (
    selectedCopy: EditEstLevelOfCare[],
    isValid: boolean
  ) => void;
}

export function EstMultiFacilityLoc(props: EstMultiFacilityLocProps) {
  const { clientId, facilityId, quoteMethod, selectedLocs, handleSelections } = props;

  const [isLoading, setIsLoading] = useState(true);
  const [rows, setRows] = useState<EditEstLevelOfCare[]>();
  const [originalRows, setOriginalRows] = useState<EditEstLevelOfCare[]>();
  const [selectedFacilityLocs, setSelectedFacilityLocs] = useState<EditEstLevelOfCare[]>(selectedLocs);
  const [searched, setSearched] = useState<string>("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const dispatch = useDispatch<AppDispatch>();
  const paramId = -2;

  const state = {
    facilities: useSelector(
      (state: RootState) =>
        state.implementationContext.implementationFacility.facilities
    ),
    masterLevelsOfCareState: useSelector(
      (state: RootState) =>
        state.adminContext.adminConfigurationContext?.levelsOfCare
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
    vob: useSelector(
      (state: RootState) => state.admissionsAdvisorContext?.vobContext.vob
    ),
  };
  const {
    facilities,
    isLoadingMasterLoc,
    configGetLOCStatus,
    masterLevelsOfCareState,
    isLoadingClientLoc,
    getClientLOCStatus,
    clientLevelsOfCareState,
    vob,
  } = state;

  useEffect(() => {
    if (masterLevelsOfCareState === []) {
      dispatch(configGetLOC(paramId));
    } else {
      getLevelsOfCareByClient();
    }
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
      loadMultiFacilityLoc(clientLevelsOfCareState);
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

  const loadMultiFacilityLoc = (multiFacLoc: EstLevelOfCare[]) => {
		let facilityLevelOfCareIds: number[] = [];
    // first f
    // get unique list of level of care names
    let clientLocNames = multiFacLoc
      .map((loc) => loc.facilityLevelOfCareName)
      .filter((value, index, _arr) => _arr.indexOf(value) === index);
    clientLocNames = clientLocNames.sort();
    let multiFacilityLocs: EditEstLevelOfCare[] = [];
    // build multi-facility levels of care
    clientLocNames.forEach((locName) => {
			facilityLevelOfCareIds = [];

      let allLocFacilities: FacilityLocListItem[] = [];
      multiFacLoc
        .filter((loc) => loc.facilityLevelOfCareName === locName)
				// eslint-disable-next-line array-callback-return
        .forEach((facility) => {
					facilityLevelOfCareIds.push(facility.facilityLevelOfCareId!)
          let facilityFacilityListItem: ImplementationFacility | undefined =
            facilities
              ?.flat()
              .find((fac) => fac?.facilityId === facility.clientFacilityId);
          allLocFacilities.push({
            facilityName: facilityFacilityListItem?.facilityName!,
            facilityId: facilityFacilityListItem?.facilityId!,
						facilityLevelOfCareId: facility.facilityLevelOfCareId!,
						selected: false
          });
        });
      // sort facility list alphabetically
      allLocFacilities.sort((a, b) =>
        a.facilityName.localeCompare(b.facilityName)
      );
      // determine default selected facility
      let defaultSelectedFacilityId = allLocFacilities[0].facilityId
      // see if estimator selected facility is present
      const thisFacilityIndex = allLocFacilities.findIndex(fac => fac.facilityId === facilityId);
      if (thisFacilityIndex > -1) {
        defaultSelectedFacilityId = allLocFacilities[thisFacilityIndex].facilityId
      }
      let namedLoc =
        allLocFacilities.length > 0
          ? multiFacLoc.find(
              (fac) =>
                fac.facilityLevelOfCareName === locName &&
                fac.clientFacilityId === defaultSelectedFacilityId
            )
          : multiFacLoc.find((p) => p.facilityLevelOfCareName === locName);
      if (namedLoc) {
        let namedLocCopy: EditEstLevelOfCare = Utils.deepClone(namedLoc);
				// multi facility locs get an id based on each facility.facilityLevelOfCareId
				namedLocCopy.multiFacilityId = facilityLevelOfCareIds.sort((a, b) => a - b).join(".");
				let ratesLos: RatesLos = getRateAndLosFromQuoteMethod(
					namedLocCopy,
					quoteMethod!,
					vob.payer?.inNetwork!
				)
        if (!namedLocCopy.facilityLevelOfCareCode) {
          namedLocCopy.facilityLevelOfCareCode = "";
        }
        if (!namedLocCopy.facilityLevelOfCareName) {
          namedLocCopy.facilityLevelOfCareName = "";
        }
				// set the allLocFacilities list item to selected
				let selectedFacListIdx = allLocFacilities.findIndex((fac) => fac?.facilityId === namedLocCopy.clientFacilityId);
				if (selectedFacListIdx) {
					allLocFacilities[selectedFacListIdx].selected = true;
				}
        namedLocCopy.facilities = allLocFacilities;
        namedLocCopy.manualRatesLos = {
          pdrRate: ratesLos.pdrRate,
          losDays: 0,
        };
        namedLocCopy.scaRatesLos = {
          pdrRate: 0,
          losDays: 0,
        };
				namedLocCopy.selectedRateLos = {
          pdrRate: ratesLos.pdrRate,
          losDays: ratesLos.losDays,
        };
        if (vob.selfPay) {
          if (namedLocCopy?.facilityPayorLocRateLos?.isCovered) {
            namedLocCopy.facilityPayorLocRateLos.isCovered = false;
          }
        }
        multiFacilityLocs.push(namedLocCopy);
      }
    });

    setRows(multiFacilityLocs);
    setOriginalRows(multiFacilityLocs);

		const selectedMultiFacilityLocsCopy: EditEstLevelOfCare[] = Utils.deepClone(selectedFacilityLocs);
		setSelectedFacilityLocs(selectedMultiFacilityLocsCopy);
  };

	const editableRateLos = (loc: EditEstLevelOfCare, value: number | null | undefined, rate: boolean) => {
		let returnData = <></>;

		switch(quoteMethod) {

			case "avglos":
				returnData = <>{value}</>
				break;
      case "sca":
        if (rate) {
          returnData = <MuiTextField
            type="number"
            style = {{width: "6em"}}
            value={value}
            onChange={(e) => changeRateLos(loc, e.target.value, rate)} />
        } else {
          returnData = <MuiTextField
            type="number"
            style = {{width: "4.5em"}}
            value={value}
            onChange={(e) => changeRateLos(loc, e.target.value, rate)} />
        }
      break;
			case "rlos":
				returnData = <>{value}</>
				break;
      case "manual":
        if (rate) {
          returnData = <>{value}</>
        } else {
          returnData = <MuiTextField
            type="number"
            style = {{width: "4.5em"}}
            value={value}
            onChange={(e) => changeRateLos(loc, e.target.value, rate)} />
        }
      break;
			default:
				// nothing
		}
		return returnData;
	}

  const changeRateLos = (loc: EditEstLevelOfCare, value: string, rate: boolean) => {
    const keyNum: number | undefined = (value !== "")? +value : undefined;
		let selectedCopy = Utils.deepClone(selectedFacilityLocs);
    let updatedLoc: EditEstLevelOfCare = updateRateLosByQuoteMethod(loc, quoteMethod!, keyNum, rate);
		let index = selectedCopy.findIndex((el: EditEstLevelOfCare) => el.multiFacilityId === loc.multiFacilityId);
		if (selectedCopy[index]) {
			selectedCopy[index] = updatedLoc;
		}
		setSelectedFacilityLocs(selectedCopy);
		const isFormValid = checkIsFormValid(selectedCopy);
		handleSelections(selectedCopy, isFormValid);
  };

  const handleFacilityChange = (event: SelectChangeEvent) => {
    const valueSplit: string[] = event.target.value.split("|");
    const multiFacilityId: string = valueSplit[0];
		const facilityId: number = parseInt(valueSplit[1]);
    const selectedFacilityLoc = selectedFacilityLocs?.find(
      (loc) => loc.multiFacilityId === multiFacilityId
    );

    if (selectedFacilityLoc) {
			let selectedFacilityLocCopy = Utils.deepClone(selectedFacilityLoc);

			const selectedFacility = selectedFacilityLoc.facilities?.find((fac) => fac.facilityId === facilityId);

      const newFacilityLoc = clientLevelsOfCareState.find(
        (loc) =>
          loc.facilityLevelOfCareId === selectedFacility?.facilityLevelOfCareId
      );
			// apply new facility loc values to selected row
      if (newFacilityLoc) {

				// update selected facility
				selectedFacilityLocCopy.facilities?.forEach(function(fac: FacilityLocListItem) {
					fac.selected = false;
				});
				let selectedFacListIdx = selectedFacilityLocCopy.facilities?.findIndex((fac: FacilityLocListItem) => fac?.facilityId === newFacilityLoc.clientFacilityId);
				if (selectedFacListIdx) {
					selectedFacilityLocCopy.facilities![selectedFacListIdx].selected = true;
				}
        selectedFacilityLocCopy.clientFacilityId = newFacilityLoc?.clientFacilityId;
				selectedFacilityLocCopy.facilityLevelOfCareId = newFacilityLoc?.facilityLevelOfCareId;
				selectedFacilityLocCopy.cfgLevelOfCareId = newFacilityLoc?.cfgLevelOfCareId;
        selectedFacilityLocCopy.facilityLocRlos = newFacilityLoc?.facilityLocRlos;
        selectedFacilityLocCopy.facilityPayorLocRateLos = newFacilityLoc?.facilityPayorLocRateLos as PayorLocRateLos;
        selectedFacilityLocCopy.vobClassificationId = newFacilityLoc?.vobClassificationId;
        selectedFacilityLocCopy.thirdPartyAverageInnLos = newFacilityLoc?.thirdPartyAverageInnLos;
				selectedFacilityLocCopy.thirdPartyAverageInnPdr = newFacilityLoc?.thirdPartyAverageInnPdr;
				selectedFacilityLocCopy.thirdPartyAverageOnnLos = newFacilityLoc?.thirdPartyAverageOnnLos;
				selectedFacilityLocCopy.thirdPartyAverageOnnPdr = newFacilityLoc?.thirdPartyAverageOnnPdr;
        selectedFacilityLocCopy.sortOrder = newFacilityLoc?.sortOrder;
        selectedFacilityLocCopy.perDiemOperatingCost = newFacilityLoc?.perDiemOperatingCost;
        selectedFacilityLocCopy.minRevenueAmount = newFacilityLoc?.minRevenueAmount;
        selectedFacilityLocCopy.minRevenueFlatRate = newFacilityLoc?.minRevenueFlatRate;
				let ratesLos: RatesLos = getRateAndLosFromQuoteMethod(
					(newFacilityLoc as EditEstLevelOfCare),
					quoteMethod!,
					vob.payer?.inNetwork!
				)
				selectedFacilityLocCopy.selectedRateLos = {
          pdrRate: ratesLos.pdrRate,
          losDays: ratesLos.losDays,
        };
      }

      let selectedFacilityLocsCopy = Utils.deepClone(selectedFacilityLocs);
      selectedFacilityLocsCopy.splice(
        selectedFacilityLocsCopy.findIndex((el: EditEstLevelOfCare) => {
          return (
            el.multiFacilityId ===
            selectedFacilityLocCopy.multiFacilityId
          );
        }),
        1
      );
      selectedFacilityLocsCopy.push(selectedFacilityLocCopy);
      setSelectedFacilityLocs(selectedFacilityLocsCopy);
			const isFormValid = checkIsFormValid(selectedFacilityLocsCopy);
			handleSelections(selectedFacilityLocsCopy, isFormValid);
    }
  };

  const facilitySelector = (thisRow: EditEstLevelOfCare) => {
    const selectedFacilityLoc = selectedFacilityLocs?.find(
      (loc) => loc.multiFacilityId === thisRow.multiFacilityId
    );

    return (
      <FormControl variant="standard" sx={{ m: 1, minWidth: 100 }}>
        <InputLabel id={selectedFacilityLoc?.facilityLevelOfCareId?.toString()}>
          Facility
        </InputLabel>

        <Select
          labelId={selectedFacilityLoc?.multiFacilityId}
          id={selectedFacilityLoc?.multiFacilityId}
          value={`${
            thisRow.multiFacilityId
          }|${
            selectedFacilityLoc?.facilities?.find((fac) => fac.facilityId === selectedFacilityLoc?.clientFacilityId)?.facilityId
          }`}
          onChange={handleFacilityChange}
          label="Facility"
        >
          {selectedFacilityLoc?.facilities &&
            [...selectedFacilityLoc?.facilities]
              ?.sort((a, b) => (a.facilityName > b.facilityName ? 1 : -1))
              .map((facility: FacilityLocListItem, index: number) => (
                <MenuItem
                  key={index}
									value={`${thisRow.multiFacilityId}|${facility.facilityId}`}
                >
                  {facility.facilityName}
                </MenuItem>
              ))}
        </Select>
      </FormControl>
    );
  };

	const getFacilityName = (thisRow: EditEstLevelOfCare) => {
		const facilityNm = admissionsAdvisorUtils.getFacilityName(thisRow.clientFacilityId, facilities);
		return facilityNm;
	}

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

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const handleCheckboxClick = (row: EditEstLevelOfCare) => {
    let index;
    let selectedCopy = [...selectedFacilityLocs];

    index = selectedCopy.findIndex(
      (el) => el.multiFacilityId === row.multiFacilityId
    );
    if (index > -1) {
      selectedCopy.splice(
        selectedCopy.findIndex((el) => {
          return el.multiFacilityId === row.multiFacilityId;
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

  const checkIsFormValid = (selectedCopy: EditEstLevelOfCare[]) => {
    return (
      selectedCopy.length > 0 &&
      selectedCopy.every((currentLoc) => (!isNaN(currentLoc.selectedRateLos?.losDays!) && !isNaN(currentLoc.selectedRateLos?.pdrRate!)))
    );
  };

  const isSelected = (multiFacilityId: string) =>
    selectedFacilityLocs.findIndex(
      (el) => el.multiFacilityId === multiFacilityId
    ) !== -1;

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
									<TableCell>Facility</TableCell>
									{ quoteMethod === "sca" && <TableCell>Rate</TableCell> }
									<TableCell>Days/Sessions</TableCell>
									<TableCell>Covered</TableCell>
								</TableRow>
							</TableHead>
              <TableBody>
                {_.sortBy(rows, "facilityLevelOfCareName").slice!(
                  page * rowsPerPage,
                  page * rowsPerPage + rowsPerPage
                ).map((row: EditEstLevelOfCare) => {
                  const isItemSelected = isSelected(row?.multiFacilityId!);
                  const selectedRow: EditEstLevelOfCare = selectedFacilityLocs[selectedFacilityLocs.findIndex((el) => el.multiFacilityId === row.multiFacilityId)];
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
                    <TableRow key={row.multiFacilityId}>
                      <TableCell>
                        <Checkbox
                          onClick={() => handleCheckboxClick(row)}
                          className="selectCheckbox"
                          checked={isItemSelected}
                        />
                      </TableCell>
                      <TableCell>{row?.facilityLevelOfCareCode}</TableCell>
                      <TableCell>{row?.facilityLevelOfCareName}</TableCell>
                      <TableCell>
                        {isItemSelected ? facilitySelector(row) : <><Typography variant="body2">{getFacilityName(row)}</Typography></>}
                      </TableCell>
											{ quoteMethod === "sca" &&
                      <TableCell>
												{isItemSelected ? (
													editableRateLos(selectedRow, ratesLos.pdrRate, true)
												) : (
                          <>{(quoteMethod === "sca" || quoteMethod === "manual") ? "" : ratesLos.pdrRate}</>
												)}
											</TableCell>
											}
                      <TableCell>
                        {isItemSelected ? (
                          editableRateLos(selectedRow, ratesLos.losDays, false)
                        ) : (
                          <>{(quoteMethod === "sca" || quoteMethod === "manual") ? "" : ratesLos.losDays}</>
                        )}
                      </TableCell>
                      <TableCell>
                        {isItemSelected ? (
                          selectedRow?.facilityPayorLocRateLos?.isCovered ? (
                            <>Yes</>
                          ) : (
                            <>No</>
                          )
                        ) : row?.facilityPayorLocRateLos?.isCovered ? (
                          <>Yes</>
                        ) : (
                          <>No</>
                        )}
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
