const sql = require('../config/connection')


module.exports = {

    //Get Game_SEL
    serv_GameDetails : (data ,callBack) => {
        sql.query('call sp_Games_SEL(?)', 
        [
           data.GameIdx
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },

    //Player Registration
    serv_PlayerRegistration : (data ,callBack) => {
        sql.query('call proc_INS_players_registration(?,?,?,?,?,?,?,?,?,?)', 
        [
           data.first_name,
           data.middle_name,
           data.last_name,
           data.birthdate,
           data.mobile_no,
           data.email_address,
           data.passhash,
           data.source_of_funds,
           data.ip_address,
           data.affiliate_code,
        ],
        (error, result) => {
        //    console.log("result", result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },

    //Player Login
    serv_LoginPLayer : (data ,callBack) => {
        sql.query('call proc_SEL_players_login(?,?,?)', 
        [
           data.mobile_no,
           data.passhash,
           data.ip_address
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //Player Login
    serv_PlayerLoginSession : (data ,callBack) => {
        sql.query('call proc_SEL_players_login_by_session(?)', 
        [
           data.session_token
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },

    //Admin Registration
    serv_userAdminRegistration : (data ,callBack) => {
        sql.query('call sp_Users_INS(?,?,?,?,?,?,?,?,?,?,?,?)', 
        [
           data.FirstName,
           data.MiddleName,
           data.LastName,
           data.RoleIdx,
           data.Username,
           data.PassHash,
           data.BirthDate,
           data.Gender,
           data.Address,
           data.ZipCode,
           data.Email,
           data.PhoneNumber,
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //Admin Listing
    serv_allUser : (data ,callBack) => {
        sql.query('call sp_Users_SEL_All(?)', 
        [
           data.RoleIdx,
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //Admin UPD
    serv_adminupdatedetails : (data ,callBack) => {
        sql.query('call sp_Users_UPD(?,?,?,?,?,?,?,?,?,?)', 
        [
           data.Idx,
           data.FirstName,
           data.MiddleName,
           data.LastName,
           data.BirthDate,
           data.Gender,
           data.ZipCode,
           data.Address,
           data.Email,
           data.PhoneNumber
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //Admin UPD
    serv_adminuserdelete : (data ,callBack) => {
        sql.query('call sp_Users_DEL(?)', 
        [
           data.Idx
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //Admin Login 
    serv_adminLogin : (data ,callBack) => {
        sql.query('call sp_Users_INS_Login(?,?,?)', 
        [
           data.Username,
           data.PassHash,
           data.IPAddress
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //Admin Login Session
    serv_adminLoginSession : (data ,callBack) => {
        sql.query('call sp_Users_SEL_Login(?)', 
        [
           data.SessionID,
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //Open Bet
    serv_inscreategames : (data ,callBack) => {
        sql.query('call sp_GamesJournal_INS_Create(?,?)', 
        [
           data.GameIdx,
           data.CreatedBy
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //Close Bet
    serv_insclosegames : (data ,callBack) => {
        sql.query('call sp_GamesJournal_INS_Close(?,?,?)', 
        [
           data.GameIdx,
           data.RoundId,
           data.ClosedBy
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //Deal Bet
    serv_insdealinggames : (data ,callBack) => {
        sql.query('call sp_GamesJournal_INS_Deal(?,?,?)', 
        [
           data.GameIdx,
           data.RoundId,
           data.DealtBy
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //Draw Bet
    serv_insdrawgames : (data ,callBack) => {
        sql.query('call sp_GamesJournal_INS_Draw_SA(?,?,?,?)', 
        [
           data.GameIdx,
           data.RoundId,
           data.RoundResult,
           data.DrawnBy
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //Cancel Bet
    serv_inscancelgames : (data ,callBack) => {
        sql.query('call sp_GamesJournal_INS_Void(?,?,?,?)', 
        [
           data.GameIdx,
           data.RoundId,
           data.CancelledBy,
           data.ReasonMsg
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //Games SEL
    serv_getallgamesjournal : (data ,callBack) => {
        sql.query('call sp_GamesJournal_SEL(?,?,?)', 
        [
           data.GameIdx,
           data.DateFrom,
           data.DateTo,
        ],
        (error, result) => {
           console.log("getallTT: ", result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //Games SEL balls
    serv_gamesjournalselball : (data ,callBack) => {
        sql.query('call sp_GamesJournal_SEL_Cards(?,?)', 
        [
           data.GameIdx,
           data.RoundId
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //winning player
    serv_summarywinningplayer : (data ,callBack) => {
        sql.query('call sp_GamesJournal_SEL_Summary_Winning_Player(?,?)', 
        [
           data.GameIdx,
           data.RoundId
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //rounds Viewer
    serv_insroundsviewer : (data ,callBack) => {
        sql.query('call sp_GamesView_INS(?,?,?)', 
        [
           data.MobileNo,
           data.GameIdx,
           data.Trigger
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //SEL rounds Viewer
    serv_getselroundsviewer : (data ,callBack) => {
        sql.query('call sp_GamesView_SEL(?)', 
        [
           data.GameIdx,
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //INS Player Journal
    serv_playersJournalins : (data ,callBack) => {
        sql.query('call sp_PlayersJournal_INS_SA(?,?,?,?,?,?,?,?,?,?)', 
        [
           data.MobileNo,
           data.SessionId,
           data.GameIdx,
           data.RoundId,
           data.TransactionId,
           data.Selection,
           data.BetAmount,
           data.IPAddress,
           data.BetType,
           data.GameId
           
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //SEL player Journal By Round
    serv_selplayersjournalbyround : (data ,callBack) => {
        sql.query('call sp_PlayersJournal_SEL_By_Player_Round_SA(?,?,?)', 
        [
           data.mobileNo,
           data.gameIdx,
           data.roundId,
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //SEL Bet Journal By Round
    serv_betjournalselbyround : (data ,callBack) => {
        sql.query('call sp_PlayersJournal_SEL_By_Round_SA(?,?)', 
        [
           data.GameIdx,
           data.RoundId,
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //SEL Players Journal Summary 
    serv_playersjournalselsummarypergamesa : (data ,callBack) => {
        sql.query('call sp_PlayersJournal_SEL_Summary_Per_Game_SA(?,?)', 
        [
           data.GameIdx,
           data.Counter,
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //SEL Players Journal
    serv_playersjournalsel : (data ,callBack) => {
        sql.query('call sp_PlayersJournal_SEL_SA(?,?,?,?,?)', 
        [
           data.Filter,
           data.BetStatus,
           data.MobileNo,
           data.DateFrom,
           data.DateTo
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //INS Operator
    serv_insertoperator : (data ,callBack) => {
        sql.query('call proc_BO_INS_operators(?,?,?,?,?,?,?)', 
        [
           data.operator_name,
           data.operator_location,
           data.operator_contact_no,
           data.first_name,
           data.middle_name,
           data.last_name,
           data.operator_id
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //SEL Operator
    serv_seloperatorlist : (data ,callBack) => {
        sql.query('call proc_BO_SEL_operators(?)', 
        [
           data.operator_id
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //INS ISCASHIN?
    serv_insiscashincashtransc : (data ,callBack) => {
        sql.query('call proc_INS_players_cash_trans(?,?,?,?,?,?,?)', 
        [
           data.cashier_id,
           data.operator_id,
           data.mobile_no,
           data.amount,
           data.is_cashin,
           data.ip_address,
           data.ext_id
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //INS CASHIER?
    serv_inscashierregistration : (data ,callBack) => {
        sql.query('call proc_BO_INS_cashiers(?,?,?,?,?,?,?)', 
        [
           data.first_name,
           data.middle_name,
           data.last_name,
           data.cashier_contact_no,
           data.operator_id,
           data.passhash,
           data.roleidx
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //SEL CASHIER?
    serv_selcashierlisting : (data ,callBack) => {
        sql.query('call proc_BO_SEL_cashiers(?)', 
        [
           data.operator_id
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },
    

    //INS CASHIER LOGIN
    serv_inscashierlogin : (data ,callBack) => {
        sql.query('call proc_BO_SEL_cashiers_login(?,?,?)', 
        [
           data.username,
           data.passhash,
           data.ip_address
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //SEL CASHIER LOGIN BY SESSION
    serv_inscashierloginbysession : (data ,callBack) => {
        sql.query('call proc_BO_SEL_cashiers_login_by_session(?)', 
        [
           data.session_token
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //INS GAME DRAW VERSION 2
    serv_gamesjournaldrawtwo : (data ,callBack) => {
        sql.query('call sp_GamesJournal_INS_Draw_SA_v3(?,?,?,?)', 
        [
           data.GameIdx,
           data.RoundId,
           data.RoundResult,
           data.DrawnBy,
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //UPD CASHIER STATUS
    serv_cashieractivestatus : (data ,callBack) => {
        sql.query('call proc_BO_UPD_cashiers_status(?)', 
        [
           data.idx
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //UPD CASHIER DETAILS
    serv_cashierupdprofiledetails : (data ,callBack) => {
        sql.query('call proc_BO_UPD_cashiers_details(?,?,?,?,?)', 
        [
           data.idx,
           data.first_name,
           data.middle_name,
           data.last_name,
           data.cashier_contact_no,
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //UPD CASHIER DETAILS
    serv_cashierupdprofilepassword : (data ,callBack) => {
        sql.query('call proc_BO_UPD_cashiers_password(?,?)', 
        [
           data.idx,
           data.passhash
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //INS AGENT
    serv_insagentregistration : (data ,callBack) => {
        sql.query('call proc_BO_INS_affiliates(?,?,?,?,?,?,?,?,?,?)', 
        [
           data.FirstName,
           data.MiddleName,
           data.LastName,
           data.MobileNo,
           data.PassHash,
           data.ParentIdx,
           data.AffiliateLevel,
           data.OperatorId,
           data.Commission,
           data.EmailAddress,
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //SEL AGENT
    serv_selaffiliateslisting : (data ,callBack) => {
        sql.query('call proc_BO_SEL_affiliates(?)', 
        [
           data.operator_id
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //UPD AGENT DETAILS
    serv_agentupdprofiledetails : (data ,callBack) => {
        sql.query('call proc_BO_UPD_affiliates_details(?,?,?,?,?)', 
        [
           data.Idx,
           data.FirstName,
           data.MiddleName,
           data.LastName,
           data.MobileNo
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //UPD AGENT PASSWORD
    serv_agentupdprofilepassword : (data ,callBack) => {
        sql.query('call proc_BO_UPD_affiliates_password(?,?)', 
        [
           data.Idx,
           data.PassHash
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //UPD AGENT STATUS
    serv_agentactivestatus : (data ,callBack) => {
        sql.query('call proc_BO_UPD_affiliates_status(?)', 
        [
           data.Idx
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //SEL PLAYER
    serv_selplayerbyaffialitecode : (data ,callBack) => {
        sql.query('call proc_BO_SEL_reports_players_list(?,?,?)', 
        [
           data.affiliate_code,
           data.date_from,
           data.date_to
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //UPD PLAYER PASSWORD
    serv_updplayerpassword : (data ,callBack) => {
        sql.query('call proc_UPD_players_password(?,?,?)', 
        [
           data.mobile_no,
           data.passhash_new,
           data.passhash_confirm
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //UPD PLAYER PASSWORD
    serv_updplayerprofiledetails : (data ,callBack) => {
        sql.query('call proc_UPD_players_details(?,?,?,?,?,?,?,?)', 
        [
           data.idx,
           data.first_name,
           data.middle_name,
           data.last_name,
           data.birthdate,
           data.mobile_no,
           data.email_address,
           data.source_of_funds
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //SEL CASH TRANSACTION
    serv_cashierreporttransaction : (data ,callBack) => {
        sql.query('call proc_BO_SEL_reports_cash_transactions(?,?,?)', 
        [
           data.operator_id,
           data.date_from,
           data.date_to
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //SEL PLAYER WALLET DETAILS
    serv_playerwalletbalance : (data ,callBack) => {
        sql.query('call proc_SEL_players_info_by_mobile_no(?)', 
        [
           data.mobile_no
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //INS LOGIN AGENT
    serv_insaffiliatelogin : (data ,callBack) => {
        sql.query('call proc_BO_SEL_affiliates_login(?,?,?)', 
        [
           data.encryptcode,
           data.passhash,
           data.ip_address
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //SEL SESSION LOGIN AGENT
    serv_selaffiliateloginbysession : (data ,callBack) => {
        sql.query('call proc_BO_SEL_affiliates_login_by_session(?)', 
        [
           data.session_token
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //UPD WINNINGS ODD/EVEN
    serv_updsidebetoddeven : (data ,callBack) => {
        sql.query('call sp_GamesJournal_UPD_Winnings_SIDE_ODEV(?,?,?)', 
        [
           data.GameIdx,
           data.RoundId,
           data.RoundResult
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //GET PLAYERJOURNAL BY DATE
    serv_getplayersdetailsbydaterange : (data ,callBack) => {
        sql.query('call sp_PlayersJournal_SEL_Summary_Per_Game_DateRange_SA(?,?,?)', 
        [
           data.GameIdx,
           data.DateFrom,
           data.DateTo
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //GET AGENT COMMISSION
    serv_getagentcommission : (data ,callBack) => {
        sql.query('call proc_BO_SEL_reports_affiliate_commission(?,?,?)', 
        [
           data.affiliate_code,
           data.date_from,
           data.date_to
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //GET SUB AGENT BY MA
    serv_getsubagentbyma : (data ,callBack) => {
        sql.query('call proc_BO_SEL_affiliates_MA(?)', 
        [
           data.affiliate_code
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },


    //GET PLAYER BY AGENT
    serv_getplayerselbyaffiliate : (data ,callBack) => {
        sql.query('call proc_BO_SEL_players_by_affiliate(?)', 
        [
           data.affiliate_code
        ],
        (error, result) => {
           console.log(result)
            if(error){
                return callBack(error)
            }
            return callBack(null, result)
        })
    },
}

