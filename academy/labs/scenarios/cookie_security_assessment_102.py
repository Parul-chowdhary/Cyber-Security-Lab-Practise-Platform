"""
Practice scenario: Cookie Security Assessment 102.

Synthetic evidence only. This module never executes shell commands or makes network requests.
The scenario is designed for defensive analysis, correlation, and remediation practice.
"""

from dataclasses import dataclass

SCENARIO_KEY="cookie-security-assessment-102"
TITLE="Cookie Security Assessment 102"
CATEGORY="Identity & Access"
DIFFICULTY="advanced"
MODE="investigation"
EXPECTED_MARKER="case-iam-0102"
EXPECTED_FLAG="NB{iam_102_evidence_confirmed}"

@dataclass(frozen=True)
class EvidenceItem:
    key:str
    label:str
    severity:str
    source:str
    summary:str

EVIDENCE=[
    EvidenceItem(
        key="e01",
        label="Evidence 01",
        severity="low",
        source="application",
        summary="Synthetic application record 01: principal svc-identity-102, source 10.215.123.77, marker baseline-102-01, event EVT-00102-01. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e02",
        label="Evidence 02",
        severity="medium",
        source="proxy",
        summary="Synthetic proxy record 02: principal svc-identity-102, source 10.215.123.77, marker baseline-102-02, event EVT-00102-02. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e03",
        label="Evidence 03",
        severity="high",
        source="endpoint",
        summary="Synthetic endpoint record 03: principal svc-identity-102, source 10.215.123.77, marker baseline-102-03, event EVT-00102-03. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e04",
        label="Evidence 04",
        severity="info",
        source="policy",
        summary="Synthetic policy record 04: principal svc-identity-102, source 10.215.123.77, marker baseline-102-04, event EVT-00102-04. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e05",
        label="Evidence 05",
        severity="low",
        source="change",
        summary="Synthetic change record 05: principal svc-identity-102, source 10.215.123.77, marker baseline-102-05, event EVT-00102-05. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e06",
        label="Evidence 06",
        severity="medium",
        source="network",
        summary="Synthetic network record 06: principal svc-identity-102, source 10.215.123.77, marker baseline-102-06, event EVT-00102-06. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e07",
        label="Evidence 07",
        severity="high",
        source="identity",
        summary="Synthetic identity record 07: principal svc-identity-102, source 10.215.123.77, marker baseline-102-07, event EVT-00102-07. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e08",
        label="Evidence 08",
        severity="info",
        source="artifact",
        summary="Synthetic artifact record 08: principal svc-identity-102, source 10.215.123.77, marker baseline-102-08, event EVT-00102-08. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e09",
        label="Evidence 09",
        severity="low",
        source="control",
        summary="Synthetic control record 09: principal svc-identity-102, source 10.215.123.77, marker baseline-102-09, event EVT-00102-09. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e10",
        label="Evidence 10",
        severity="medium",
        source="authentication",
        summary="Synthetic authentication record 10: principal svc-identity-102, source 10.215.123.77, marker baseline-102-10, event EVT-00102-10. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e11",
        label="Evidence 11",
        severity="high",
        source="application",
        summary="Synthetic application record 11: principal svc-identity-102, source 10.215.123.77, marker baseline-102-11, event EVT-00102-11. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e12",
        label="Evidence 12",
        severity="info",
        source="proxy",
        summary="Synthetic proxy record 12: principal svc-identity-102, source 10.215.123.77, marker baseline-102-12, event EVT-00102-12. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e13",
        label="Evidence 13",
        severity="low",
        source="endpoint",
        summary="Synthetic endpoint record 13: principal svc-identity-102, source 10.215.123.77, marker baseline-102-13, event EVT-00102-13. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e14",
        label="Evidence 14",
        severity="medium",
        source="policy",
        summary="Synthetic policy record 14: principal svc-identity-102, source 10.215.123.77, marker baseline-102-14, event EVT-00102-14. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e15",
        label="Evidence 15",
        severity="high",
        source="change",
        summary="Synthetic change record 15: principal svc-identity-102, source 10.215.123.77, marker baseline-102-15, event EVT-00102-15. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e16",
        label="Evidence 16",
        severity="info",
        source="network",
        summary="Synthetic network record 16: principal svc-identity-102, source 10.215.123.77, marker baseline-102-16, event EVT-00102-16. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e17",
        label="Evidence 17",
        severity="low",
        source="identity",
        summary="Synthetic identity record 17: principal svc-identity-102, source 10.215.123.77, marker baseline-102-17, event EVT-00102-17. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e18",
        label="Evidence 18",
        severity="medium",
        source="artifact",
        summary="Synthetic artifact record 18: principal svc-identity-102, source 10.215.123.77, marker baseline-102-18, event EVT-00102-18. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e19",
        label="Evidence 19",
        severity="high",
        source="control",
        summary="Synthetic control record 19: principal svc-identity-102, source 10.215.123.77, marker baseline-102-19, event EVT-00102-19. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e20",
        label="Evidence 20",
        severity="info",
        source="authentication",
        summary="Synthetic authentication record 20: principal svc-identity-102, source 10.215.123.77, marker baseline-102-20, event EVT-00102-20. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e21",
        label="Evidence 21",
        severity="low",
        source="application",
        summary="Synthetic application record 21: principal svc-identity-102, source 10.215.123.77, marker baseline-102-21, event EVT-00102-21. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e22",
        label="Evidence 22",
        severity="medium",
        source="proxy",
        summary="Synthetic proxy record 22: principal svc-identity-102, source 10.215.123.77, marker baseline-102-22, event EVT-00102-22. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e23",
        label="Evidence 23",
        severity="high",
        source="endpoint",
        summary="Synthetic endpoint record 23: principal svc-identity-102, source 10.215.123.77, marker baseline-102-23, event EVT-00102-23. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e24",
        label="Evidence 24",
        severity="info",
        source="policy",
        summary="Synthetic policy record 24: principal svc-identity-102, source 10.215.123.77, marker baseline-102-24, event EVT-00102-24. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e25",
        label="Evidence 25",
        severity="low",
        source="change",
        summary="Synthetic change record 25: principal svc-identity-102, source 10.215.123.77, marker baseline-102-25, event EVT-00102-25. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e26",
        label="Evidence 26",
        severity="medium",
        source="network",
        summary="Synthetic network record 26: principal svc-identity-102, source 10.215.123.77, marker baseline-102-26, event EVT-00102-26. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e27",
        label="Evidence 27",
        severity="high",
        source="identity",
        summary="Synthetic identity record 27: principal svc-identity-102, source 10.215.123.77, marker baseline-102-27, event EVT-00102-27. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e28",
        label="Evidence 28",
        severity="info",
        source="artifact",
        summary="Synthetic artifact record 28: principal svc-identity-102, source 10.215.123.77, marker baseline-102-28, event EVT-00102-28. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e29",
        label="Evidence 29",
        severity="low",
        source="control",
        summary="Synthetic control record 29: principal svc-identity-102, source 10.215.123.77, marker baseline-102-29, event EVT-00102-29. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e30",
        label="Evidence 30",
        severity="medium",
        source="authentication",
        summary="Synthetic authentication record 30: principal svc-identity-102, source 10.215.123.77, marker baseline-102-30, event EVT-00102-30. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e31",
        label="Evidence 31",
        severity="high",
        source="application",
        summary="Synthetic application record 31: principal svc-identity-102, source 10.215.123.77, marker baseline-102-31, event EVT-00102-31. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e32",
        label="Evidence 32",
        severity="info",
        source="proxy",
        summary="Synthetic proxy record 32: principal svc-identity-102, source 10.215.123.77, marker baseline-102-32, event EVT-00102-32. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e33",
        label="Evidence 33",
        severity="low",
        source="endpoint",
        summary="Synthetic endpoint record 33: principal svc-identity-102, source 10.215.123.77, marker case-iam-0102, event EVT-00102-33. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e34",
        label="Evidence 34",
        severity="medium",
        source="policy",
        summary="Synthetic policy record 34: principal svc-identity-102, source 10.215.123.77, marker baseline-102-34, event EVT-00102-34. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e35",
        label="Evidence 35",
        severity="high",
        source="change",
        summary="Synthetic change record 35: principal svc-identity-102, source 10.215.123.77, marker baseline-102-35, event EVT-00102-35. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e36",
        label="Evidence 36",
        severity="info",
        source="network",
        summary="Synthetic network record 36: principal svc-identity-102, source 10.215.123.77, marker baseline-102-36, event EVT-00102-36. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e37",
        label="Evidence 37",
        severity="low",
        source="identity",
        summary="Synthetic identity record 37: principal svc-identity-102, source 10.215.123.77, marker baseline-102-37, event EVT-00102-37. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e38",
        label="Evidence 38",
        severity="medium",
        source="artifact",
        summary="Synthetic artifact record 38: principal svc-identity-102, source 10.215.123.77, marker baseline-102-38, event EVT-00102-38. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e39",
        label="Evidence 39",
        severity="high",
        source="control",
        summary="Synthetic control record 39: principal svc-identity-102, source 10.215.123.77, marker baseline-102-39, event EVT-00102-39. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e40",
        label="Evidence 40",
        severity="info",
        source="authentication",
        summary="Synthetic authentication record 40: principal svc-identity-102, source 10.215.123.77, marker baseline-102-40, event EVT-00102-40. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e41",
        label="Evidence 41",
        severity="low",
        source="application",
        summary="Synthetic application record 41: principal svc-identity-102, source 10.215.123.77, marker baseline-102-41, event EVT-00102-41. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e42",
        label="Evidence 42",
        severity="medium",
        source="proxy",
        summary="Synthetic proxy record 42: principal svc-identity-102, source 10.215.123.77, marker baseline-102-42, event EVT-00102-42. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e43",
        label="Evidence 43",
        severity="high",
        source="endpoint",
        summary="Synthetic endpoint record 43: principal svc-identity-102, source 10.215.123.77, marker baseline-102-43, event EVT-00102-43. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e44",
        label="Evidence 44",
        severity="info",
        source="policy",
        summary="Synthetic policy record 44: principal svc-identity-102, source 10.215.123.77, marker baseline-102-44, event EVT-00102-44. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e45",
        label="Evidence 45",
        severity="low",
        source="change",
        summary="Synthetic change record 45: principal svc-identity-102, source 10.215.123.77, marker baseline-102-45, event EVT-00102-45. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e46",
        label="Evidence 46",
        severity="medium",
        source="network",
        summary="Synthetic network record 46: principal svc-identity-102, source 10.215.123.77, marker baseline-102-46, event EVT-00102-46. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e47",
        label="Evidence 47",
        severity="high",
        source="identity",
        summary="Synthetic identity record 47: principal svc-identity-102, source 10.215.123.77, marker baseline-102-47, event EVT-00102-47. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e48",
        label="Evidence 48",
        severity="info",
        source="artifact",
        summary="Synthetic artifact record 48: principal svc-identity-102, source 10.215.123.77, marker baseline-102-48, event EVT-00102-48. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e49",
        label="Evidence 49",
        severity="low",
        source="control",
        summary="Synthetic control record 49: principal svc-identity-102, source 10.215.123.77, marker baseline-102-49, event EVT-00102-49. Correlate context before escalation.",
    ),
    EvidenceItem(
        key="e50",
        label="Evidence 50",
        severity="medium",
        source="authentication",
        summary="Synthetic authentication record 50: principal svc-identity-102, source 10.215.123.77, marker baseline-102-50, event EVT-00102-50. Correlate context before escalation.",
    ),
]

def _event_log():
    rows=[]
    for n,item in enumerate(EVIDENCE,start=1):
        rows.append(f"2026-08-24T{n%23:02d}:{(n*7)%60:02d}:00Z level={item.severity} source={item.source} key={item.key} {item.summary}")
    return "\n".join(rows)

def _policy_text():
    return "\n".join([
        "NULLBYTE TRAINING POLICY / Cookie Security Assessment 102",
        "Validate identity, timestamp, source, and action before escalation.",
        "Treat isolated anomalies as leads rather than proof.",
        "Correlate at least two synthetic evidence sources.",
        "Do not test any external system from this training environment.",
        "Decisive markers for this exercise begin with case-iam-.",
    ])

def _timeline_csv():
    rows=["time,source,actor,action,result,reference"]
    for n,item in enumerate(EVIDENCE,start=1):
        actor="svc-identity-102" if n%3 else "baseline-service"
        action=["read","authenticate","update","evaluate"][n%4]
        result="review" if n==33 else "expected"
        reference="case-iam-0102" if n==33 else f"ref-102-{n:02d}"
        rows.append(f"2026-08-24T12:{n%60:02d}:00Z,{item.source},{actor},{action},{result},{reference}")
    return "\n".join(rows)

class Scenario:
    def initial_state(self):
        return {"phase":"triage","reviewed":[],"history":[],"answer_attempts":0,"resolved":False}

    def files(self):
        return {"events_102.log":_event_log(),"policy_102.txt":_policy_text(),"timeline_102.csv":_timeline_csv(),"README.txt":self._readme()}

    def _readme(self):
        return "\n".join([
            "Cookie Security Assessment 102",
            "Mission: identify the decisive synthetic evidence marker.",
            "Use ls, cat, grep, inspect, evidence, status, and answer.",
            "The simulator is intentionally non-networked and deterministic.",
        ])

    def status_text(self,state):
        return f"phase={state.get('phase','triage')} reviewed={len(state.get('reviewed',[]))} resolved={'yes' if state.get('resolved') else 'no'}"

    def inspect(self,target,state):
        target=(target or "").strip().lower()
        if not target:return "usage: inspect <evidence-key|source>"
        found=[x for x in EVIDENCE if x.key==target or x.source==target]
        if not found:return "No synthetic evidence matched that selector."
        return "\n".join(f"[{x.severity.upper()}] {x.key} {x.source}: {x.summary}" for x in found)

    def evidence_text(self):
        return "\n".join(f"{x.key:<4} {x.severity:<6} {x.source:<16} {x.label}" for x in EVIDENCE)

    def evaluate_answer(self,response,state):
        response=(response or "").strip();attempts=int(state.get("answer_attempts",0))+1;patch={"answer_attempts":attempts}
        if response.lower()==EXPECTED_MARKER.lower():
            patch.update({"resolved":True,"phase":"resolved"})
            return True,f"Evidence confirmed. Submit flag {EXPECTED_FLAG} in the challenge panel.",patch
        return False,"That marker is not decisive. Correlate the event log with the timeline and policy notes.",patch

    def briefing(self):
        return {
            "title":TITLE,
            "category":CATEGORY,
            "difficulty":DIFFICULTY,
            "mode":MODE,
            "objective":"Correlate synthetic evidence and identify the decisive marker.",
            "rules":[
                "Stay inside the local simulator.",
                "Use evidence correlation rather than guessing.",
                "Do not interpret synthetic addresses as real targets.",
                "Document the evidence supporting your conclusion.",
            ],
        }
